import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CircuitLink } from '@/components/site/circuit-link';
import { WorkspaceScene } from '@/components/site/workspace-scene';

describe('Illustrated workspace interactions', () => {
  it('reveals a personal note when a desk object is chosen and puts it away when chosen again', () => {
    render(<WorkspaceScene />);
    const microscope = screen.getByRole('button', { name: /Microscope/ });
    expect(screen.getByText('Welcome to my desk')).toBeVisible();
    fireEvent.click(microscope);
    expect(microscope).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('heading', { name: 'Health sciences' })).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: /Circuit board/ }));
    expect(microscope).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('heading', { name: 'Electronics' })).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: /Circuit board/ }));
    expect(screen.getByText('Welcome to my desk')).toBeVisible();
  });

  it('lights the circuit when the switch is closed and darkens it when reopened', () => {
    const { container } = render(<CircuitLink />);
    const circuit = container.querySelector('.circuit');
    fireEvent.click(screen.getByRole('button', { name: 'Close the circuit' }));
    expect(circuit).toHaveAttribute('data-on', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Open the circuit' }));
    expect(circuit).toHaveAttribute('data-on', 'false');
  });
});
