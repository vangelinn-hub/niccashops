import { render, screen } from '@testing-library/react';
import App from './App';

test('renders hero eyebrow', () => {
    render( < App / > );
    const eyebrow = screen.getByText(/new trend/i);
    expect(eyebrow).toBeInTheDocument();
});

test('renders products title', () => {
    render( < App / > );
    const title = screen.getByText(/our trendy products/i);
    expect(title).toBeInTheDocument();
});

test('renders deal of the week', () => {
    render( < App / > );
    const deal = screen.getByText(/deal of the week/i);
    expect(deal).toBeInTheDocument();
});