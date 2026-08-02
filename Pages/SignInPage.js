require('dotenv').config();

class SignInPage {
    constructor(page) {
        this.page = page
        this.signInLink = page.getByRole('link', { name: 'Sign In' }).first();
        this.emailInput = page.getByPlaceholder('Enter your email');
        this.passwordInput = page.getByPlaceholder('Enter your password');
        this.signInButton = page.getByRole('button', { name: 'Sign in' }).first();
        this.closeButton = page.locator('.driver-popover-close-btn');
        
    }

    async goto() {
        await this.page.goto('/');
    }

    async signIn() {
        await this.signInLink.click();
        await this.emailInput.fill(process.env.USER_EMAIL);
        await this.passwordInput.fill(process.env.USER_PASSWORD);
        await this.signInButton.click();
        // await this.closeButton.click();
        if (await this.closeButton.isVisible()) {
        await this.closeButton.click();
        }

    
        
    }

    async signInWithCredentials(email, password) {
        await this.signInLink.click();
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInButton.click();
    }
}

module.exports = SignInPage;