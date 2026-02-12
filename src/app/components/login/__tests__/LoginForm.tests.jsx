import userEvent from '@testing-library/user-event';

import '@testing-library/jest-dom';

import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import LoginForm from '../LoginForm';

describe("LoginForm", () => {
    const singInWithEmailAndPasswordHandler = jest.fn();

    beforeEach(() => {
        render(
            <LoginForm
                singInWithEmailAndPasswordHandler={singInWithEmailAndPasswordHandler}
            />
        );
    });

    describe("Render", () => {
        it('should render E-mail input and label', () => {
            const myEmailLabelElement = screen.getByTestId('email');
            const emailInput = screen.getByLabelText('email'); // ? screen.getByRole('textbox', { name: /email/i });

            expect(emailInput).toBeVisible();
            expect(myEmailLabelElement).toBeInTheDocument();
            expect(myEmailLabelElement).toHaveTextContent('E-mail');
        });

        it('should render Password input and label', () => {
            const myPasswordLabelElement = screen.getByTestId('password');
            const passwordInput = screen.getByLabelText('password');

            expect(passwordInput).toBeVisible();
            expect(myPasswordLabelElement).toBeInTheDocument();
            expect(myPasswordLabelElement).toHaveTextContent('Senha');
        });
    });

    describe("Behaviour", () => {
        it('should display matching error when email is invalid', async () => {
            const emailInput = screen.getByLabelText('email');
            fireEvent.input(emailInput, { target: { value: 'test' } });

            const passwordInput = screen.getByLabelText('password');
            fireEvent.input(passwordInput, { target: { value: 'password' } });

            const loginButton = screen.getByTestId('login-button');
            fireEvent.submit(loginButton);

            const emaiLErrorMessage = 'E-mail em formato inválido!';
            const spanErrorElements = await screen.findAllByRole('alert');
            expect(spanErrorElements).toHaveLength(1);
            expect(spanErrorElements[0]).toHaveTextContent(emaiLErrorMessage);

            expect(emailInput).toHaveValue('test');
            expect(passwordInput).toHaveValue('password');

            await waitFor(() =>
                expect(singInWithEmailAndPasswordHandler).not.toHaveBeenCalledTimes(1)
            );
        });

        it('should display matching error when password is invalid', async () => {
            const emailInput = screen.getByLabelText('email');
            fireEvent.input(emailInput, { target: { value: 'lucas@gmail.com' } });

            const passwordInput = screen.getByLabelText('password');
            fireEvent.input(passwordInput, { target: { value: '123' } });

            const loginButton = screen.getByTestId('login-button');
            fireEvent.submit(loginButton);

            const passwordErrorMessage =
                'A senha precisa conter no mínimo 6 caracteres!';
            const spanErrorElements = await screen.findAllByRole('alert');
            expect(spanErrorElements).toHaveLength(1);
            expect(spanErrorElements[0]).toHaveTextContent(passwordErrorMessage);

            expect(emailInput).toHaveValue('lucas@gmail.com');
            expect(passwordInput).toHaveValue('123');

            await waitFor(() =>
                expect(singInWithEmailAndPasswordHandler).not.toHaveBeenCalledTimes(1)
            );
        });

        it('should submit successfully when form is valid', async () => {
            const user = userEvent.setup();

            const emailInput = screen.getByLabelText('email');
            const passwordInput = screen.getByLabelText('password');
            const loginButton = screen.getByTestId('login-button');

            await user.type(emailInput, 'bernardoduarte.mg@gmail.com');
            await user.type(passwordInput, '123456');

            await user.click(loginButton);

            await waitFor(() => {
                expect(singInWithEmailAndPasswordHandler).toHaveBeenCalledTimes(1);
            });

            expect(singInWithEmailAndPasswordHandler).toHaveBeenCalledWith({
                email: 'bernardoduarte.mg@gmail.com',
                password: '123456',
            });
        });

    });
});