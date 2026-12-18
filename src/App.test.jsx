import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

function renderApp() {
    localStorage.clear();
    document.documentElement.className = 'dark';
    return render(<App />);
}

function requiredElement(element) {
    if (!element) {
        throw new Error('Expected element to exist');
    }

    return element;
}

describe('Portfolio app', () => {
    it('renders the main portfolio sections and hero content', () => {
        renderApp();

        expect(
            screen.getByRole('heading', { name: /building reliable software/i }),
        ).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /download resume/i })).toHaveAttribute(
            'href',
            '/Resume___Mukesh_JUNE_2026.pdf',
        );
    });

    describe('experience dates', () => {
        afterEach(() => vi.useRealTimers());

        it.each([
            [new Date(2026, 5, 30), '7 months', '10+'],
            [new Date(2026, 6, 1), '8 months', '11+'],
            [new Date(2026, 10, 1), '1 year', '11+'],
            [new Date(2026, 11, 18), '1 year 1 month', '11+'],
            [new Date(2027, 0, 1), '1 year 2 months', '11+'],
        ])('calculates current and overall experience on %s', (date, tenure, years) => {
            vi.useFakeTimers({ toFake: ['Date'] });
            vi.setSystemTime(date);
            renderApp();

            const current = requiredElement(
                screen.getByText('Nov 2025 - Present').closest('article'),
            );
            expect(within(current).getByText(tenure)).toBeInTheDocument();
            const previous = requiredElement(
                screen.getByText('Apr 2024 - Nov 2025').closest('article'),
            );
            expect(within(previous).getByText('1 year 8 months')).toBeInTheDocument();
            expect(screen.getByText(years)).toBeInTheDocument();
            expect(
                screen.getByText(`Overall experience: ${years} years from July 2015 to present`),
            ).toBeInTheDocument();
        });
    });

    it('filters projects by category and resets filters', async () => {
        const user = userEvent.setup();
        renderApp();

        expect(screen.getByText(/showing 7 projects/i)).toBeInTheDocument();

        const categoryGroup = requiredElement(
            screen.getByText('Category').closest('.project-filter-group'),
        );
        await user.click(within(categoryGroup).getByRole('button', { name: 'Finance' }));

        expect(screen.getByText(/showing 2 projects/i)).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Finance Analyser' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Global Calculator' })).toBeInTheDocument();
        expect(
            screen.queryByRole('heading', { name: 'Batch Release Buddy' }),
        ).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: /reset filters/i }));
        expect(screen.getByText(/showing 7 projects/i)).toBeInTheDocument();
    });

    it('shows both browser extensions and their project links under Extensions & Add-ons', async () => {
        const user = userEvent.setup();
        renderApp();

        await user.click(screen.getByRole('button', { name: 'Extensions & Add-ons' }));
        expect(screen.getByText(/showing 2 projects/i)).toBeInTheDocument();

        const easyShot = within(
            requiredElement(screen.getByRole('heading', { name: 'EasyShot' }).closest('article')),
        );
        const superTatkal = within(
            requiredElement(
                screen.getByRole('heading', { name: 'Super Tatkal' }).closest('article'),
            ),
        );
        expect(easyShot.getByRole('link', { name: 'View on GitHub' })).toHaveAttribute(
            'href',
            'https://github.com/patelnwd/easyshot',
        );
        expect(superTatkal.getByRole('link', { name: 'View full screenshot' })).toHaveAttribute(
            'href',
            superTatkal.getByRole('img').getAttribute('src'),
        );

        await user.click(screen.getByRole('button', { name: 'JavaScript' }));
        await user.click(screen.getByRole('button', { name: 'Open source' }));
        expect(screen.getByRole('heading', { name: 'EasyShot' })).toBeInTheDocument();
        expect(screen.queryByRole('heading', { name: 'Super Tatkal' })).not.toBeInTheDocument();
    });

    it('filters projects by stack', async () => {
        const user = userEvent.setup();
        renderApp();

        const stackGroup = requiredElement(
            screen.getByText('Stack').closest('.project-filter-group'),
        );
        await user.click(within(stackGroup).getByRole('button', { name: 'AWS' }));

        expect(screen.getByText(/showing 1 projects/i)).toBeInTheDocument();
        expect(
            screen.getByRole('heading', { name: 'OMitra Journey Platform' }),
        ).toBeInTheDocument();
        expect(
            screen.queryByRole('heading', { name: 'Global Calculator' }),
        ).not.toBeInTheDocument();
    });

    it('toggles from the default dark mode to light mode', async () => {
        const user = userEvent.setup();
        renderApp();

        await user.click(screen.getByRole('button', { name: /toggle theme/i }));

        expect(document.documentElement).toHaveClass('light');
        expect(localStorage.getItem('theme')).toBe('light');
    });

    it('exposes live and source links for Global Calculator', () => {
        renderApp();

        const project = requiredElement(
            screen.getByRole('heading', { name: 'Global Calculator' }).closest('article'),
        );

        expect(within(project).getByRole('link', { name: /view project/i })).toHaveAttribute(
            'href',
            'https://patelnwd.github.io/global-calculator/',
        );
        expect(within(project).getByRole('link', { name: /source/i })).toHaveAttribute(
            'href',
            'https://github.com/patelnwd/global-calculator',
        );
    });

    it('reveals experience resume highlights when a panel is expanded', () => {
        renderApp();

        const solutionArchitectHeading = requiredElement(
            screen
                .getAllByRole('heading', { name: 'Solution Architect' })
                .find((heading) => heading.tagName === 'H3'),
        );
        const panel = requiredElement(solutionArchitectHeading.closest('article'));
        fireEvent.click(within(panel).getByText('Resume highlights'));

        expect(
            within(panel).getByText(/designed and architected enterprise-grade applications/i),
        ).toBeInTheDocument();
    });
});
