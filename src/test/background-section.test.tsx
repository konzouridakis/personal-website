import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BackgroundSection } from '@/components/site/background-section';

describe('Expandable personal background', () => {
  it('keeps highlights collapsed and lets readers independently open education and experience details', () => {
    render(<BackgroundSection />);
    const study = screen.getByRole('button', { name: /MSc in Automation Systems & Robotics/ });
    const work = screen.getByRole('button', { name: /Space Hellas/ });
    expect(study).toHaveAttribute('aria-expanded', 'false');
    expect(work).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(study);
    expect(study).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Department of Mechanical Engineering')).toBeVisible();
    fireEvent.click(work);
    expect(work).toHaveAttribute('aria-expanded', 'true');
    expect(study).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Diagnosed VoIP issues and optimized SIP communications.')).toBeVisible();
    fireEvent.click(study);
    expect(study).toHaveAttribute('aria-expanded', 'false');
    expect(work).toHaveAttribute('aria-expanded', 'true');
  });
});