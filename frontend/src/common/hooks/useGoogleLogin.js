import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../config/firebase.config';
import { googleAuth } from '../api/feature/auth/auth.service';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { setAccessToken } from '../../core/redux/slices/auth.slice';

const useGoogleLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleContinueWithGoogle = async () => {
    try {
      console.log('🚀 Starting Google authentication...');

      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      console.log('✅ Google authentication successful!');
      console.log('📋 Firebase User Details:', {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        emailVerified: user.emailVerified,
        providerId: user.providerData[0]?.providerId,
        accessToken: result._tokenResponse?.idToken
          ? '***' + result._tokenResponse.idToken.slice(-4)
          : 'Not available',
        refreshToken: user.refreshToken ? '***' + user.refreshToken.slice(-4) : 'Not available',
      });

      const userInfo = {
        email: user.email,
        fullName: user.displayName,
        uid: user.uid,
      };

      console.log('📤 Sending user info to backend:', userInfo);

      const data = await googleAuth(userInfo);

      console.log('📥 Backend response:', {
        hasAccessToken: !!data?.accessToken,
        accessTokenPreview: data?.accessToken ? '***' + data.accessToken.slice(-4) : 'Not received',
        dataKeys: Object.keys(data || {}),
      });

      dispatch(setAccessToken(data?.accessToken));
      toast.success('Google login successful!');
      if (data) navigate('/');
    } catch (error) {
      console.error('❌ Google Login failed:', {
        errorCode: error.code,
        errorMessage: error.message,
        errorStack: error.stack,
      });
      toast.error(error.message || 'Google Login failed');
    }
  };

  return handleContinueWithGoogle;
};

export default useGoogleLogin;
