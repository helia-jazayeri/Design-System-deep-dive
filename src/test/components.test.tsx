import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Badge, Button, Checkbox, Input, Pagination, Radio, SearchInput, Sidebar, Switch, Table, getPageWindow } from '../components';

describe('Button', () => {
  it('maps props to data attributes and defaults to type="button"', () => {
    render(
      <Button variant="outlined" color="secondary" size="lg">
        Confirm
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Confirm' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveAttribute('data-variant', 'outlined');
    expect(button).toHaveAttribute('data-color', 'secondary');
    expect(button).toHaveAttribute('data-size', 'lg');
  });

  it('does not fire onClick when disabled', async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Confirm
      </Button>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders an icon-only fab', () => {
    render(<Button shape="fab" icon="bell" aria-label="Notifications" />);
    const button = screen.getByRole('button', { name: 'Notifications' });
    expect(button).toHaveAttribute('data-shape', 'fab');
    expect(button.querySelector('svg')).not.toBeNull();
  });
});

describe('Input', () => {
  it('links label, input and helper text', () => {
    render(<Input label="Label" helperText="Helper" required />);
    const input = screen.getByLabelText(/Label/);
    expect(input).toBeRequired();
    expect(input).toHaveAccessibleDescription('Helper');
  });

  it('marks the field invalid', () => {
    render(<Input label="Label" isInvalid />);
    expect(screen.getByLabelText(/Label/)).toBeInvalid();
  });
});

describe('SearchInput', () => {
  it('shows the message and describes the input with it', () => {
    render(<SearchInput aria-label="Search" isInvalid message="No results" />);
    expect(screen.getByRole('searchbox')).toHaveAccessibleDescription('No results');
  });
});

describe('Toggle controls', () => {
  it('Switch toggles', async () => {
    render(<Switch label="Label" />);
    const control = screen.getByRole('switch', { name: 'Label' });
    expect(control).not.toBeChecked();
    await userEvent.click(control);
    expect(control).toBeChecked();
  });

  it('Checkbox toggles', async () => {
    render(<Checkbox label="Label" />);
    const control = screen.getByRole('checkbox', { name: 'Label' });
    await userEvent.click(control);
    expect(control).toBeChecked();
  });

  it('Radio selects', async () => {
    render(<Radio name="r" label="Label" />);
    const control = screen.getByRole('radio', { name: 'Label' });
    await userEvent.click(control);
    expect(control).toBeChecked();
  });
});

describe('Badge', () => {
  it('exposes its tone', () => {
    render(<Badge tone="error">Inactive</Badge>);
    expect(screen.getByText('Inactive')).toHaveAttribute('data-tone', 'error');
  });
});

describe('Pagination', () => {
  it('computes a window that always contains the current page', () => {
    expect(getPageWindow(1, 12, 6)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(getPageWindow(6, 12, 6)).toEqual([4, 5, 6, 7, 8, 9]);
    expect(getPageWindow(12, 12, 6)).toEqual([7, 8, 9, 10, 11, 12]);
    expect(getPageWindow(2, 3, 6)).toEqual([1, 2, 3]);
  });

  it('marks the current page and navigates', async () => {
    const onPageChange = vi.fn();
    render(<Pagination page={1} pageCount={5} onPageChange={onPageChange} />);
    expect(screen.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });
});

describe('Pagination compact', () => {
  it('shows previous, "Page X of N" and next only', async () => {
    const onPageChange = vi.fn();
    render(<Pagination variant="compact" page={3} pageCount={39} onPageChange={onPageChange} />);
    expect(screen.getByText('Page 3 of 39')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'First page' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Last page' })).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Previous page' }));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });
});

describe('Sidebar', () => {
  it('marks the active item and reports selection', async () => {
    const onSelect = vi.fn();
    render(
      <Sidebar
        activeId="a"
        onSelect={onSelect}
        items={[
          { id: 'a', label: 'Dashboard', icon: 'dashboard' },
          { id: 'b', label: 'Settings', icon: 'settings' },
        ]}
      />,
    );
    expect(screen.getByRole('button', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(screen.getByRole('button', { name: 'Settings' }));
    expect(onSelect).toHaveBeenCalledWith('b');
  });
});

describe('Table', () => {
  it('renders headers, rows, toolbar and footer', () => {
    render(
      <Table
        caption="Links"
        columns={[
          { key: 'name', header: 'Name', cell: (row: { name: string }) => row.name },
          { key: 'index', header: '#', cell: (_row, index) => index + 1 },
        ]}
        rows={[{ name: 'A' }, { name: 'B' }]}
        getRowKey={(row) => row.name}
        toolbar={<span>Toolbar</span>}
        footer={<span>Footer</span>}
      />,
    );
    expect(screen.getByRole('table', { name: 'Links' })).toBeInTheDocument();
    expect(screen.getAllByRole('columnheader')).toHaveLength(2);
    expect(screen.getAllByRole('row')).toHaveLength(3);
    expect(screen.getByText('Toolbar')).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });
});
