import { useState, type ReactNode } from 'react';
import {
  Badge,
  BarChart,
  Button,
  Card,
  Checkbox,
  Dialog,
  DateRangePicker,
  DateTimePicker,
  DonutChart,
  Drawer,
  EmptyState,
  Filter,
  Header,
  Icon,
  Input,
  LineChart,
  Menu,
  Pagination,
  Radio,
  SearchInput,
  SegmentedControl,
  Select,
  SetupChecklist,
  Sidebar,
  Stat,
  StatGroup,
  Switch,
  Table,
  Tabs,
  Textarea,
  useToast,
  type IconName,
  type SidebarItem,
  type TableColumn,
} from '../components';
import { icons } from '../components/Icon/icons';
import styles from './ComponentSheet.module.css';

/**
 * Component showcase at #/showcase. Mirrors the sections of the Figma component sheet,
 * plus the components added for the 2026 redesign. AppShell is the layout of every merchant page.
 */

const sidebarItems: SidebarItem[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'links', label: 'Payment links', icon: 'link', count: '12' },
  { id: 'transactions', label: 'Transactions', icon: 'arrowsSwap', badge: '3 new' },
  { id: 'settlements', label: 'Settlements', icon: 'bank' },
];

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const currencyWhole = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const count = new Intl.NumberFormat('en-US');

const chartValues = [180, 240, 265, 210, 300, 355, 290, 205, 260, 612, 280, 330, 395, 340];
const chartCompare = [170, 210, 250, 230, 260, 300, 280, 190, 240, 270, 250, 300, 340, 310];
const chartLabels = chartValues.map((_, index) => `Nov ${index + 1}`);

interface LinkRow {
  id: number;
  title: string;
  customer: string;
  amount: number;
  status: 'notOpened' | 'opened' | 'paid' | 'expired';
  createdAt: Date;
}

const statusLabel: Record<LinkRow['status'], { text: string; tone: 'success' | 'warning' | 'neutral'; icon: IconName }> = {
  notOpened: { text: 'Not opened', tone: 'neutral', icon: 'check' },
  opened: { text: 'Opened', tone: 'warning', icon: 'checkDouble' },
  paid: { text: 'Paid', tone: 'success', icon: 'check' },
  expired: { text: 'Expired', tone: 'neutral', icon: 'timer' },
};

const rows: LinkRow[] = [
  { id: 1, title: 'Running shoes, size 42', customer: 'Mina R.', amount: 129, status: 'paid', createdAt: new Date(2026, 10, 26) },
  { id: 2, title: 'Cake order, Saturday pickup', customer: 'Arash K.', amount: 64, status: 'opened', createdAt: new Date(2026, 10, 26) },
  { id: 3, title: 'Tutoring, 4 sessions', customer: 'Sara M.', amount: 160, status: 'notOpened', createdAt: new Date(2026, 10, 26) },
  { id: 4, title: 'Yoga class pack, 10 visits', customer: 'Elena V.', amount: 120, status: 'expired', createdAt: new Date(2026, 10, 17) },
];

const columns: TableColumn<LinkRow>[] = [
  {
    key: 'title',
    header: 'Link',
    cell: (row) => (
      <span className={styles.stack}>
        <strong>{row.title}</strong>
        <span className={styles.caption}>{row.customer}</span>
      </span>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    width: 'var(--Spacing-36)',
    cell: (row) => (
      <Badge tone={statusLabel[row.status].tone} icon={statusLabel[row.status].icon}>
        {statusLabel[row.status].text}
      </Badge>
    ),
  },
  { key: 'createdAt', header: 'Created', width: 'var(--Spacing-36)', cell: (row) => shortDate.format(row.createdAt) },
  { key: 'amount', header: 'Amount', align: 'end', width: 'var(--Spacing-28)', cell: (row) => currency.format(row.amount) },
  {
    key: 'actions',
    header: <span className={styles.visuallyHidden}>Actions</span>,
    align: 'end',
    width: 'var(--Spacing-20)',
    cell: () => <Button variant="ghost" shape="icon" size="sm" icon="copy" aria-label="Copy link" />,
  },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {children}
    </section>
  );
}

function DateTimePickerDemo() {
  const [value, setValue] = useState('');
  return <DateTimePicker label="Delivery time" value={value} onChange={setValue} min={new Date(2026, 10, 27)} today={new Date(2026, 10, 27)} />;
}

export function ComponentSheet() {
  const [activeId, setActiveId] = useState('home');
  const [page, setPage] = useState(1);
  const [compactPage, setCompactPage] = useState(1);
  const [tab, setTab] = useState('all');
  const [filter, setFilter] = useState<string[]>(['opened']);
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [device, setDevice] = useState<'phone' | 'desktop'>('desktop');
  const [kind, setKind] = useState('single');
  const [expires, setExpires] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const toast = useToast();

  return (
    <main className={styles.page}>
      <Section title="Header">
        <Header
          title="Payment links"
          description="12 links are out now. $1,436.00 is waiting to be paid"
          searchProps={{ 'aria-label': 'Search' }}
          actions={<Button icon="plus">Create link</Button>}
        />
      </Section>

      <Section title="Button">
        <div className={styles.grid}>
          {(['filled', 'outlined'] as const).map((variant) =>
            (['sm', 'md', 'lg'] as const).map((size) => (
              <div key={`${variant}-${size}`} className={styles.cell}>
                <span className={styles.caption}>
                  {variant} / {size}
                </span>
                <div className={styles.stack}>
                  <Button variant={variant} size={size}>
                    Confirm
                  </Button>
                  <Button variant={variant} size={size} icon="plus">
                    Confirm
                  </Button>
                  <Button variant={variant} size={size} disabled>
                    Confirm
                  </Button>
                </div>
              </div>
            )),
          )}
          <div className={styles.cell}>
            <span className={styles.caption}>secondary</span>
            <div className={styles.stack}>
              <Button color="secondary">Confirm</Button>
              <Button color="secondary" variant="outlined">
                Remind
              </Button>
            </div>
          </div>
          <div className={styles.cell}>
            <span className={styles.caption}>ghost</span>
            <div className={styles.stack}>
              <Button variant="ghost" icon="copy">
                Copy link
              </Button>
              <Button variant="ghost" color="secondary">
                Remove
              </Button>
            </div>
          </div>
          <div className={styles.cell}>
            <span className={styles.caption}>fab / icon</span>
            <div className={styles.row}>
              <Button shape="fab" icon="plus" aria-label="Create link" />
              <Button shape="fab" icon="bell" variant="outlined" aria-label="Notifications" />
              <Button shape="icon" size="sm" variant="outlined" color="secondary" icon="filter" aria-label="Filter" />
              <Button shape="icon" size="sm" variant="ghost" icon="more" aria-label="More actions" />
            </div>
          </div>
        </div>
      </Section>

      <Section title="Input">
        <div className={styles.fields}>
          <Input label="Title" placeholder="Running shoes, size 42" />
          <Input label="Amount" prefix="$" suffix="USD" placeholder="0.00" />
          <Input label="Customer name" isOptional placeholder="Mina R." />
          <Input label="Amount" prefix="$" suffix="USD" defaultValue="0" isInvalid helperText="Enter an amount above $0" />
          <Input label="Disabled" placeholder="Not editable" disabled />
          <Input label="With icon" icon="clock" helperText="Helper text goes here." />
        </div>
      </Section>

      <Section title="Select / Textarea">
        <div className={styles.fields}>
          <Select
            label="Expires after"
            defaultValue="7"
            options={[
              { value: '1', label: '1 day' },
              { value: '7', label: '7 days' },
              { value: '30', label: '30 days' },
            ]}
          />
          <Select label="With helper" helperText="Customers can't pay after this." options={[{ value: '7', label: '7 days' }]} />
          <Textarea label="Note for the customer" isOptional placeholder="Ships tomorrow morning if you pay today." />
          <Textarea label="Invalid" isInvalid helperText="Keep it under 200 characters." defaultValue="Too long" />
        </div>
      </Section>

      <Section title="Search input">
        <div className={styles.fields}>
          <SearchInput aria-label="Search" />
          <SearchInput aria-label="Search" defaultValue="Bag" />
          <SearchInput
            aria-label="Search with suggestions"
            placeholder="Try a name"
            suggestions={[
              { id: "a", label: "Mina R.", icon: "user" },
              { id: "b", label: "Leo P.", icon: "user" },
              { id: "c", label: "Running shoes, size 42", icon: "link" },
            ]}
          />
          <SearchInput aria-label="Search" isInvalid message="No results found" />
          <SearchInput aria-label="Search" disabled />
        </div>
      </Section>

      <Section title="Toggle">
        <div className={styles.toggleGrid}>
          <Switch aria-label="Switch" />
          <Switch aria-label="Switch" defaultChecked />
          <Switch aria-label="Switch" disabled />
          <Switch aria-label="Switch" disabled defaultChecked />
          <Switch label="Label" />
          <Switch label="Label" defaultChecked />
          <Switch label="Label" disabled />
          <Switch label="Label" disabled defaultChecked />
          <Radio name="a" label="Label" />
          <Radio name="b" label="Label" defaultChecked />
          <Radio name="c" label="Label" disabled />
          <Radio name="d" label="Label" disabled defaultChecked />
          <Checkbox label="Label" />
          <Checkbox label="Label" defaultChecked />
          <Checkbox label="Label" disabled />
          <Checkbox label="Label" disabled defaultChecked />
        </div>
        <div className={styles.fields}>
          <Radio variant="card" name="kind" value="single" label="One customer" description="Closes after one payment" checked={kind === 'single'} onChange={() => setKind('single')} />
          <Radio variant="card" name="kind" value="reusable" label="Anyone with the link" description="For things you sell often" checked={kind === 'reusable'} onChange={() => setKind('reusable')} />
          <Checkbox label="Ask for a phone number" description="So you can reach them about delivery" defaultChecked />
          <Checkbox label="Link expires" checked={expires} onChange={(event) => setExpires(event.target.checked)}>
            <Select
              aria-label="Expires after"
              options={[
                { value: '7', label: '7 days' },
                { value: '30', label: '30 days' },
              ]}
            />
          </Checkbox>
        </div>
      </Section>

      <Section title="Badge">
        <div className={styles.row}>
          <Badge tone="success" icon="check">
            Paid
          </Badge>
          <Badge tone="warning" icon="checkDouble">
            Opened
          </Badge>
          <Badge tone="neutral" icon="check">
            Not opened
          </Badge>
          <Badge tone="brand" icon="link">
            Reusable
          </Badge>
          <Badge tone="error" icon="alertCircle">
            Failed
          </Badge>
          <Badge tone="info">Demo</Badge>
        </div>
      </Section>

      <Section title="Tabs / Segmented control">
        <div className={styles.stack}>
          <Tabs
            label="Link status"
            items={[
              { id: 'all', label: 'All', count: '65' },
              { id: 'opened', label: 'Opened', count: '5', tone: 'warning' },
              { id: 'paid', label: 'Paid', count: '48', tone: 'success' },
            ]}
            value={tab}
            onChange={setTab}
          />
          <div className={styles.row}>
            <SegmentedControl
              label="Chart period"
              value={period}
              onChange={setPeriod}
              options={[
                { value: 'daily', label: 'Daily' },
                { value: 'weekly', label: 'Weekly' },
                { value: 'monthly', label: 'Monthly' },
              ]}
            />
            <SegmentedControl
              label="Preview size"
              value={device}
              onChange={setDevice}
              options={[
                { value: 'phone', label: 'Phone', icon: 'phone', isIconOnly: true },
                { value: 'desktop', label: 'Desktop', icon: 'monitor', isIconOnly: true },
              ]}
            />
          </div>
        </div>
      </Section>

      <Section title="Stat">
        <StatGroup>
          <Stat
            tone="blue"
            icon="cash"
            label="Collected"
            value={currency.format(8240.5)}
            chip={
              <>
                <Icon name="arrowUp" size={14} />
                12%
              </>
            }
            detail="vs October"
          />
          <Stat tone="green" icon="checkCircle" label="Payments" value={count.format(64)} chip="3 failed tries" detail="2 paid later" />
          <Stat tone="amber" icon="hourglass" label="Waiting to be paid" value={currency.format(1849)} chip="12 links" detail="out now" />
          <Stat tone="indigo" icon="bank" label="Next payout" value={currency.format(1180)} chip="Arrives tomorrow" />
        </StatGroup>
        <StatGroup>
          <Stat variant="soft" tone="green" icon="checkCircle" label="Paid out in November" value={currency.format(8912.1)} chip="26 payouts" detail="Soft variant, for pages other than the dashboard" />
          <Stat variant="soft" tone="amber" icon="receipt" label="Fees this month" value={currency.format(238.41)} chip="2.5% of sales" />
          <Stat variant="soft" tone="indigo" icon="calendar" label="Average payout" value={currency.format(342.77)} chip="One a day" />
          <Stat variant="soft" tone="blue" icon="bank" label="Paid out in total" value={currency.format(52310)} chip="161 payouts" />
        </StatGroup>
        <StatGroup>
          <Stat label="Collected" value={currency.format(8240.5)} detail="Plain tone, for numbers inside a card" />
          <Stat label="Payments" value={count.format(64)} detail="3 failed tries, 2 paid later" />
        </StatGroup>
      </Section>

      <Section title="Stat, metric variant">
        <StatGroup>
          <Stat
            variant="metric"
            tone="blue"
            icon="link"
            label="Total links created"
            value={count.format(124)}
            trend={
              <>
                <Icon name="arrowUp" size={14} />
                +12%
              </>
            }
            detail="46 paid • 68 waiting • 10 other"
          />
          <Stat
            variant="metric"
            tone="green"
            icon="cash"
            label="Total collected"
            value={currency.format(48292)}
            trend={
              <>
                <Icon name="arrowUp" size={14} />
                +24%
              </>
            }
            detail="3,410 payments"
            aside="Avg $141.61"
          />
          <Stat variant="metric" tone="amber" icon="chartLine" label="Average conversion" value="4.8%" trend="−0.6 pts" trendTone="error" detail="Paid in 4 h, typically" aside="70 of 87 sent" />
          <Stat variant="metric" tone="neutral" icon="eye" label="Link views" value="94.2k" unit="30 days" detail="62% mobile" aside="38% desktop" />
        </StatGroup>
      </Section>

      <Section title="Date range picker">
        <DateRangePicker
          autoFocus={false}
          min={new Date(2026, 8, 14)}
          max={new Date(2026, 10, 27)}
          today={new Date(2026, 10, 27)}
          presets={[
            { label: 'Last 7 days', from: new Date(2026, 10, 21), to: new Date(2026, 10, 27) },
            { label: 'Last 30 days', from: new Date(2026, 9, 29), to: new Date(2026, 10, 27) },
          ]}
          onApply={() => undefined}
          onCancel={() => undefined}
        />
      </Section>

      <Section title="Date and time picker">
        <DateTimePickerDemo />
      </Section>

      <Section title="Bar chart">
        <BarChart
          labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
          barLabel="Money collected"
          values={[420, 380, 510, 260, 470, 690, 540]}
          formatValue={(value) => currency.format(value)}
          line={{ label: 'Payments', values: [6, 5, 7, 3, 6, 11, 8], formatValue: (value) => count.format(value) }}
          highlightIndex={5}
          height={220}
          summary="Sample data: money and payments per weekday."
        />
      </Section>

      <Section title="Donut chart">
        <DonutChart
          slices={[
            { id: 'a', label: 'Yoga drop-in class', value: 1240, note: '82 payments' },
            { id: 'b', label: 'Logo design', value: 830, note: '2 payments' },
            { id: 'c', label: 'Cake order', value: 512, note: '8 payments' },
            { id: 'other', label: '12 other items', value: 1460 },
          ]}
          otherId="other"
          formatValue={(value) => currency.format(value)}
          centerLabel="November"
          getHref={(slice) => (slice.id === 'other' ? undefined : `#/links?q=${encodeURIComponent(slice.label)}`)}
          summary="Sample data: money by item. Hover a row to see it in the middle of the ring."
        />
      </Section>

      <Section title="Card">
        <Card
          title="Latest payments"
          subtitle="Money that just came in through your links"
          actions={
            <Button variant="ghost" color="primary" size="sm">
              View all
            </Button>
          }
          footer={<span>Footer: pagination or totals</span>}
        >
          <p>
            Card content. Status pills inside cards use a dot: <Badge tone="success" hasDot>Paid</Badge> <Badge tone="error" hasDot>Failed</Badge>
          </p>
        </Card>
      </Section>

      <Section title="Line chart">
        <LineChart
          summary="Money collected per day, sample data."
          labels={chartLabels}
          ticks={[
            { index: 0, label: 'Nov 1' },
            { index: 7, label: 'Nov 8' },
            { index: 13, label: 'Nov 14' },
          ]}
          series={[
            { id: 'nov', label: 'November', values: chartValues, variant: 'primary' },
            { id: 'oct', label: 'October, same days', values: chartCompare, variant: 'compare' },
          ]}
          formatValue={(value) => currency.format(value)}
          formatTick={(value) => currencyWhole.format(value)}
          highlightIndex={9}
          highlightNote="Nov 10 · 9 payments"
          describe={() => 'Sample data'}
          height={220}
        />
      </Section>

      <Section title="Setup checklist / Empty state">
        <div className={styles.stack}>
          <SetupChecklist
            title="Get ready to take payments"
            steps={[
              { id: '1', title: 'Create your first link', description: 'Takes under a minute.', isDone: true },
              { id: '2', title: 'Add your payout account', description: 'So your money can reach you.', isDone: false, action: <Button size="sm">Add account</Button> },
              { id: '3', title: 'Get your first payment', description: 'Send a link in any chat.', isDone: false },
            ]}
          />
          <EmptyState title="No links here yet" description="Links show up here as soon as you create them." action={<Button icon="plus">Create link</Button>} />
        </div>
      </Section>

      <Section title="Menu / Dialog / Drawer / Toast">
        <div className={styles.row}>
          <Menu
            items={[
              { id: 'copy', label: 'Copy link', icon: 'copy', onSelect: () => toast.show('Link copied', { tone: 'success' }) },
              { id: 'pin', label: 'Pin to menu', icon: 'pin', onSelect: () => toast.show('Pinned') },
              { id: 'off', label: 'Turn off link', icon: 'power', isDanger: true, onSelect: () => setIsDialogOpen(true) },
            ]}
          />
          <Button variant="outlined" color="secondary" onClick={() => setIsDialogOpen(true)}>
            Open dialog
          </Button>
          <Button variant="outlined" color="secondary" onClick={() => setIsDrawerOpen(true)}>
            Open drawer
          </Button>
          <Button variant="outlined" color="secondary" onClick={() => toast.show('Reminder copied', { tone: 'success' })}>
            Show toast
          </Button>
          <Button variant="outlined" color="secondary" onClick={() => toast.show("Couldn't copy. Select the text and copy it yourself.", { tone: 'error' })}>
            Error toast
          </Button>
        </div>
        <Dialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          title="Turn off this link?"
          description="It stops taking payments. You can't turn it back on, but you can create a new link."
          actions={
            <>
              <Button variant="outlined" color="secondary" onClick={() => setIsDialogOpen(false)}>
                Keep it on
              </Button>
              <Button onClick={() => setIsDialogOpen(false)}>Turn off link</Button>
            </>
          }
        />
        <Drawer
          variant="modal"
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          title={currency.format(129)}
          description="Mina R. · Nov 26, 2:12 PM"
          footer={
            <Button variant="outlined" color="secondary" onClick={() => setIsDrawerOpen(false)}>
              Open link
            </Button>
          }
        >
          <Badge tone="success" icon="check">
            Paid
          </Badge>
        </Drawer>
      </Section>

      <Section title="Pagination">
        <div className={styles.stack}>
          <Pagination page={page} pageCount={12} onPageChange={setPage} />
          <Pagination variant="compact" page={compactPage} pageCount={12} onPageChange={setCompactPage} />
        </div>
      </Section>

      <Section title="Side bar">
        <div className={styles.sidebarDemo}>
          <Sidebar
            items={sidebarItems}
            footerItems={[{ id: 'settings', label: 'Settings', icon: 'sliders' }]}
            activeId={activeId}
            onSelect={setActiveId}
            brand={<strong>Paylo</strong>}
            footer={<span>Seller account</span>}
          />
        </div>
      </Section>

      <Section title="Table">
        <Table
          caption="Payment links"
          columns={columns}
          rows={rows}
          getRowKey={(row) => row.id}
          onRowClick={(row) => toast.show(`Open ${row.title}`)}
          getRowLabel={(row) => `Open ${row.title}`}
          hasRowNumbers
          toolbar={
            <>
              <Filter
                title="Filter links"
                options={[
                  { id: 'opened', label: 'Opened', count: '1', tone: 'warning' },
                  { id: 'paid', label: 'Paid', count: '1', tone: 'success' },
                  { id: 'expired', label: 'Expired', count: '2' },
                ]}
                value={filter}
                onChange={setFilter}
              />
              <div className={styles.toolbarSearch}>
                <SearchInput aria-label="Search links" placeholder="Search links" />
              </div>
            </>
          }
          footer={<Pagination page={page} pageCount={12} onPageChange={setPage} />}
        />
      </Section>

      <Section title="Icons">
        <div className={styles.row}>
          {iconNames.map((name) => (
            <span key={name} className={styles.iconCell} title={name}>
              <Icon name={name} />
            </span>
          ))}
        </div>
      </Section>
    </main>
  );
}

const iconNames = Object.keys(icons) as IconName[];
