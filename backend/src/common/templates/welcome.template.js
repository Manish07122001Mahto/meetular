export const welcomeTemplate = (data) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Meetular</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Inter', 'Segoe UI', Arial, sans-serif; background-color: #0a0a0f;">
    <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #0a0a0f; padding: 40px 20px;">
        <tr>
            <td align="center">
                <table role="presentation" style="max-width: 600px; width: 100%; border-collapse: collapse; background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); border-radius: 16px; box-shadow: 0 8px 32px rgba(255, 215, 0, 0.1); overflow: hidden; border: 1px solid rgba(255, 215, 0, 0.1);">
                    <!-- Header with gradient accent -->
                    <tr>
                        <td style="padding: 0; background: linear-gradient(90deg, #FFD700 0%, #FFA500 50%, #FFD700 100%); height: 4px;"></td>
                    </tr>
                    
                    <!-- Logo Section -->
                    <tr>
                        <td style="padding: 40px 40px 20px; text-align: center;">
                            <img src="https://i.postimg.cc/yNxSmyPh/MEETULAR-LOGO-1.png" alt="Meetular Logo" style="width: 60px; height: auto; display: block; margin: 0 auto;" />
                        </td>
                    </tr>
                    
                    <!-- Main Content -->
                    <tr>
                        <td style="padding: 0 40px 40px;">
                            <h1 style="margin: 0 0 16px; font-size: 32px; font-weight: 700; color: #ffffff; text-align: center;">Welcome to Meetular! 🎉</h1>
                            
                            <p style="margin: 0 0 24px; font-size: 16px; line-height: 1.6; color: #b8b8d1; text-align: center;">
                                Hi <strong style="color: #FFD700;">${data.name}</strong>,
                            </p>

                            <p style="margin: 0 0 24px; font-size: 16px; line-height: 1.6; color: #b8b8d1; text-align: center;">
                                This is your Unique Username for Meetular <strong style="color: #FFD700;">${data.uniqueUserName}</strong>
                            </p>
                            
                            <p style="margin: 0 0 24px; font-size: 16px; line-height: 1.6; color: #b8b8d1; text-align: center;">
                                We're thrilled to have you on board! You've just joined a community dedicated to <strong style="color: #FFD700;">breaking language barriers</strong> with real-time AI translation.
                            </p>
                            
                            <p style="margin: 0 0 32px; font-size: 16px; line-height: 1.6; color: #b8b8d1; text-align: center;">
                                Your account has been successfully created, and you're all set to explore everything Meetular has to offer.
                            </p>
                            
                            <!-- CTA Button -->
                            <table role="presentation" style="width: 100%; border-collapse: collapse; margin: 0 0 32px;">
                                <tr>
                                    <td align="center">
                                        <a href="https://meetular.com" style="display: inline-block; padding: 16px 48px; background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%); color: #0a0a0f; text-decoration: none; font-size: 16px; font-weight: 600; border-radius: 8px; box-shadow: 0 4px 20px rgba(255, 215, 0, 0.4);">Get Started</a>
                                    </td>
                                </tr>
                            </table>
                            
                            <!-- Feature Box -->
                            <table role="presentation" style="width: 100%; border-collapse: collapse; margin: 0 0 24px;">
                                <tr>
                                    <td style="background: rgba(255, 215, 0, 0.05); padding: 24px; border-radius: 12px; border: 1px solid rgba(255, 215, 0, 0.1);">
                                        <h3 style="margin: 0 0 16px; font-size: 18px; font-weight: 600; color: #FFD700;">What's Next?</h3>
                                        <ul style="margin: 0; padding: 0 0 0 20px; font-size: 14px; line-height: 1.8; color: #b8b8d1;">
                                            <li style="margin-bottom: 8px;">Complete your profile to personalize your experience</li>
                                            <li style="margin-bottom: 8px;">Schedule your first meeting with real-time translation</li>
                                            <li style="margin-bottom: 8px;">Explore our 140+ language support and voice cloning</li>
                                            <li>Connect with your team across language barriers</li>
                                        </ul>
                                    </td>
                                </tr>
                            </table>
                            
                            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #8585a3; text-align: center;">
                                Need help getting started? Our support team is here for you 24/7.
                            </p>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="padding: 30px 40px; background: rgba(0, 0, 0, 0.2); border-top: 1px solid rgba(255, 215, 0, 0.1);">
                            <p style="margin: 0 0 8px; font-size: 14px; color: #b8b8d1; text-align: center;">
                                Welcome aboard,<br/>
                                <strong style="color: #FFD700;">The Meetular Team</strong>
                            </p>
                            <p style="margin: 0 0 16px; font-size: 12px; color: #8585a3; text-align: center;">
                                © ${new Date().getFullYear()} Meetular. All rights reserved.
                            </p>
                            <p style="margin: 0; font-size: 12px; color: #8585a3; text-align: center;">
                                <a href="https://meetular.com/help" style="color: #FFD700; text-decoration: none;">Help Center</a> • 
                                <a href="https://meetular.com/privacy" style="color: #FFD700; text-decoration: none;">Privacy Policy</a> • 
                                <a href="https://meetular.com/terms" style="color: #FFD700; text-decoration: none;">Terms of Service</a>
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
