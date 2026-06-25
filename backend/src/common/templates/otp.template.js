export const otpTemplate = (data) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OTP Verification</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Inter', 'Segoe UI', Arial, sans-serif; background-color: #0a0a0f;">
    <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #0a0a0f; padding: 40px 20px;">
        <tr>
            <td align="center">
                <table role="presentation" style="max-width: 600px; width: 100%; border-collapse: collapse; background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); border-radius: 16px; box-shadow: 0 8px 32px rgba(255, 215, 0, 0.1); overflow: hidden; border: 1px solid rgba(255, 215, 0, 0.1);">
                    <!-- Logo Section -->
                    <tr>
                        <td style="padding: 40px 40px 20px; text-align: center;">
                            <img src="https://i.postimg.cc/yNxSmyPh/MEETULAR-LOGO-1.png" alt="Meetular Logo" style="width: 60px; height: auto; display: block; margin: 0 auto;" />
                        </td>
                    </tr>
                    
                    <!-- Main Content -->
                    <tr>
                        <td style="padding: 0 40px 40px;">
                            <h1 style="margin: 0 0 16px; font-size: 28px; font-weight: 700; color: #ffffff; text-align: center;">Verify Your Account</h1>
                            
                            <p style="margin: 0 0 24px; font-size: 16px; line-height: 1.6; color: #b8b8d1; text-align: center;">
                                Hi <strong style="color: #FFD700;">${data.name}</strong>,
                            </p>
                            
                            <p style="margin: 0 0 32px; font-size: 16px; line-height: 1.6; color: #b8b8d1; text-align: center;">
                                Use the following One-Time Password (OTP) to complete your verification:
                            </p>
                            
                            <!-- OTP Box -->
                            <table role="presentation" style="width: 100%; border-collapse: collapse; margin: 0 0 32px;">
                                <tr>
                                    <td align="center">
                                        <div style="display: inline-block; background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%); padding: 24px 48px; border-radius: 12px; box-shadow: 0 8px 24px rgba(255, 215, 0, 0.3);">
                                            <span style="font-size: 40px; font-weight: 700; color: #0a0a0f; letter-spacing: 12px; font-family: 'Courier New', monospace;">${data.otp}</span>
                                        </div>
                                    </td>
                                </tr>
                            </table>
                            
                            <!-- Warning Box -->
                            <table role="presentation" style="width: 100%; border-collapse: collapse; margin: 0 0 24px;">
                                <tr>
                                    <td style="background: rgba(255, 215, 0, 0.05); border-left: 4px solid #FFD700; padding: 16px 20px; border-radius: 8px;">
                                        <p style="margin: 0; font-size: 14px; line-height: 1.5; color: #b8b8d1;">
                                            ⏱ This OTP will expire in <strong style="color: #FFD700;">2 minutes</strong>. Please do not share this code with anyone.
                                        </p>
                                    </td>
                                </tr>
                            </table>
                            
                            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #8585a3; text-align: center;">
                                If you didn't request this code, please ignore this email or contact our support team.
                            </p>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="padding: 30px 40px; background: rgba(0, 0, 0, 0.2); border-top: 1px solid rgba(255, 215, 0, 0.1);">
                            <p style="margin: 0 0 8px; font-size: 14px; color: #b8b8d1; text-align: center;">
                                Best regards,<br/>
                                <strong style="color: #FFD700;">The Meetular Team</strong>
                            </p>
                            <p style="margin: 0; font-size: 12px; color: #8585a3; text-align: center;">
                                © ${new Date().getFullYear()} Meetular. All rights reserved.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
`;
