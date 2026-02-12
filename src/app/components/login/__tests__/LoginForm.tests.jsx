import userEvent from '@testing-library/user-event';

import '@testing-library/jest-dom';

import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import LoginForm from '../LoginForm';

describe("LoginForm", () => {
    let singInWithEmailAndPasswordHandler;

    beforeEach(() => {
        singInWithEmailAndPasswordHandler = jest.fn();

        render(
            <LoginForm
                singInWithEmailAndPasswordHandler={
                    singInWithEmailAndPasswordHandler
                }
            />
        );
    });

    describe("Render", () => {
        it('should render E-mail input and label', () => {
            const myEmailLabelElement = screen.getByTestId('email');
            const emailInput = screen.getByLabelText('email');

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
            const user = userEvent.setup();

            const emailInput = screen.getByLabelText('email');
            const passwordInput = screen.getByLabelText('password');
            const loginButton = screen.getByTestId('login-button');

            await user.type(emailInput, 'test');
            await user.type(passwordInput, 'password');
            await user.click(loginButton);

            const emaiLErrorMessage = 'E-mail em formato inválido!';
            const spanErrorElements = await screen.findAllByRole('alert');

            expect(spanErrorElements).toHaveLength(1);
            expect(spanErrorElements[0]).toHaveTextContent(emaiLErrorMessage);

            expect(singInWithEmailAndPasswordHandler).not.toHaveBeenCalled();
        });

        it('should display matching error when password is invalid', async () => {
            const user = userEvent.setup();

            const emailInput = screen.getByLabelText('email');
            const passwordInput = screen.getByLabelText('password');
            const loginButton = screen.getByTestId('login-button');

            await user.type(emailInput, 'lucas@gmail.com');
            await user.type(passwordInput, '123');
            await user.click(loginButton);

            const passwordErrorMessage =
                'A senha precisa conter no mínimo 6 caracteres!';
            const spanErrorElements = await screen.findAllByRole('alert');

            expect(spanErrorElements).toHaveLength(1);
            expect(spanErrorElements[0]).toHaveTextContent(passwordErrorMessage);

            expect(singInWithEmailAndPasswordHandler).not.toHaveBeenCalled();
        });

        it('should submit successfully when form is valid', async () => {
            const user = userEvent.setup();

            const emailInput = screen.getByLabelText('email');
            const passwordInput = screen.getByLabelText('password');
            const loginButton = screen.getByTestId('login-button');

            await user.type(emailInput, 'bernardoduarte.mg@gmail.com');
            await user.type(passwordInput, '123456');
            await user.click(loginButton);

            await waitFor(() =>
                expect(singInWithEmailAndPasswordHandler).toHaveBeenCalledWith({
                    email: 'bernardoduarte.mg@gmail.com',
                    password: '123456',
                })
            );
        });
    });
});