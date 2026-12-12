import { useMemo, useState, type ReactNode } from 'react';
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
import { useI18n, type MessageKey } from '../i18n';
import styles from './ComponentSheet.module.css';

/**
 * Component showcase at #/showcase. Mirrors the sections of the Figma component sheet,
 * plus the components added for the 2026 redesign. AppShell is the layout of every merchant page.
 */

type StatusKey = 'notOpened' | 'opened' | 'paid' | 'expired';

interface LinkRow {
  id: number;
  title: string;
  customer: string;
  amount: number;
  status: StatusKey;
  createdAt: Date;
}

const statusStyle: Record<StatusKey, { label: MessageKey; tone: 'success' | 'warning' | 'neutral'; icon: IconName }> = {
  notOpened: { label: 'showcase.common.notOpened', tone: 'neutral', icon: 'check' },
  opened: { label: 'showcase.common.opened', tone: 'warning', icon: 'checkDouble' },
  paid: { label: 'showcase.common.paid', tone: 'success', icon: 'check' },
  expired: { label: 'showcase.common.expired', tone: 'neutral', icon: 'timer' },
};

const chartValues = [180, 240, 265, 210, 300, 355, 290, 205, 260, 612, 280, 330, 395, 340];
const chartCompare = [170, 210, 250, 230, 260, 300, 280, 190, 240, 270, 250, 300, 340, 310];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {children}
    </section>
  );
}

function DateTimePickerDemo({ label }: { label: string }) {
  const [value, setValue] = useState('');
  return <DateTimePicker label={label} value={value} onChange={setValue} min={new Date(2026, 10, 27)} today={new Date(2026, 10, 27)} />;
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
  const { t, locale } = useI18n();

  // The sheet shows sample data in dollars, written the way the chosen language writes numbers and dates.
  const { currency, currencyWhole, shortDate, count, percent, percentOne, compact, weekday, day, dateTime } = useMemo(
    () => ({
      currency: new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD' }),
      currencyWhole: new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }),
      shortDate: new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', year: 'numeric' }),
      count: new Intl.NumberFormat(locale),
      percent: new Intl.NumberFormat(locale, { style: 'percent' }),
      percentOne: new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 }),
      compact: new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 }),
      weekday: new Intl.DateTimeFormat(locale, { weekday: 'short' }),
      day: new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' }),
      dateTime: new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }),
    }),
    [locale],
  );
  const nov = (date: number) => day.format(new Date(2026, 10, date));
  // 2026-11-02 is a Monday.
  const weekdays = Array.from({ length: 7 }, (_, index) => weekday.format(new Date(2026, 10, 2 + index)));
  const chartLabels = chartValues.map((_, index) => nov(index + 1));

  const sidebarItems: SidebarItem[] = [
    { id: 'home', label: t('showcase.sidebar.home'), icon: 'home' },
    { id: 'links', label: t('showcase.common.paymentLinks'), icon: 'link', count: count.format(12) },
    { id: 'transactions', label: t('showcase.sidebar.transactions'), icon: 'arrowsSwap', badge: t('showcase.sidebar.new') },
    { id: 'settlements', label: t('showcase.sidebar.settlements'), icon: 'bank' },
  ];

  const rows: LinkRow[] = [
    { id: 1, title: t('showcase.row.shoes'), customer: t('showcase.row.mina'), amount: 129, status: 'paid', createdAt: new Date(2026, 10, 26) },
    { id: 2, title: t('showcase.row.cake'), customer: t('showcase.row.arash'), amount: 64, status: 'opened', createdAt: new Date(2026, 10, 26) },
    { id: 3, title: t('showcase.row.tutoring'), customer: t('showcase.row.sara'), amount: 160, status: 'notOpened', createdAt: new Date(2026, 10, 26) },
    { id: 4, title: t('showcase.row.yoga'), customer: t('showcase.row.elena'), amount: 120, status: 'expired', createdAt: new Date(2026, 10, 17) },
  ];

  const columns: TableColumn<LinkRow>[] = [
    {
      key: 'title',
      header: t('showcase.table.link'),
      cell: (row) => (
        <span className={styles.stack}>
          <strong>{row.title}</strong>
          <span className={styles.caption}>{row.customer}</span>
        </span>
      ),
    },
    {
      key: 'status',
      header: t('showcase.table.status'),
      width: 'var(--Spacing-36)',
      cell: (row) => (
        <Badge tone={statusStyle[row.status].tone} icon={statusStyle[row.status].icon}>
          {t(statusStyle[row.status].label)}
        </Badge>
      ),
    },
    { key: 'createdAt', header: t('showcase.table.created'), width: 'var(--Spacing-36)', cell: (row) => shortDate.format(row.createdAt) },
    { key: 'amount', header: t('showcase.table.amount'), align: 'end', width: 'var(--Spacing-28)', cell: (row) => currency.format(row.amount) },
    {
      key: 'actions',
      header: <span className={styles.visuallyHidden}>{t('showcase.table.actions')}</span>,
      align: 'end',
      width: 'var(--Spacing-20)',
      cell: () => <Button variant="ghost" shape="icon" size="sm" icon="copy" aria-label={t('showcase.common.copyLink')} />,
    },
  ];

  return (
    <main className={styles.page}>

      <Section title={t('showcase.section.header')}>
        <Header
          title={t('showcase.common.paymentLinks')}
          description={t('showcase.header.description', { amount: currency.format(1436) })}
          searchProps={{ 'aria-label': t('showcase.common.search') }}
          actions={<Button icon="plus">{t('showcase.common.createLink')}</Button>}
        />
      </Section>

      <Section title={t('showcase.section.button')}>
        <div className={styles.grid}>
          {(['filled', 'outlined'] as const).map((variant) =>
            (['sm', 'md', 'lg'] as const).map((size) => (
              <div key={`${variant}-${size}`} className={styles.cell}>
                <span className={styles.caption}>
                  {variant} / {size}
                </span>
                <div className={styles.stack}>
                  <Button variant={variant} size={size}>
                    {t('showcase.common.confirm')}
                  </Button>
                  <Button variant={variant} size={size} icon="plus">
                    {t('showcase.common.confirm')}
                  </Button>
                  <Button variant={variant} size={size} disabled>
                    {t('showcase.common.confirm')}
                  </Button>
                </div>
              </div>
            )),
          )}
          <div className={styles.cell}>
            <span className={styles.caption}>secondary</span>
            <div className={styles.stack}>
              <Button color="secondary">{t('showcase.common.confirm')}</Button>
              <Button color="secondary" variant="outlined">
                {t('showcase.button.remind')}
              </Button>
            </div>
          </div>
          <div className={styles.cell}>
            <span className={styles.caption}>ghost</span>
            <div className={styles.stack}>
              <Button variant="ghost" icon="copy">
                {t('showcase.common.copyLink')}
              </Button>
              <Button variant="ghost" color="secondary">
                {t('showcase.button.remove')}
              </Button>
            </div>
          </div>
          <div className={styles.cell}>
            <span className={styles.caption}>fab / icon</span>
            <div className={styles.row}>
              <Button shape="fab" icon="plus" aria-label={t('showcase.common.createLink')} />
              <Button shape="fab" icon="bell" variant="outlined" aria-label={t('showcase.button.notifications')} />
              <Button shape="icon" size="sm" variant="outlined" color="secondary" icon="filter" aria-label={t('showcase.button.filter')} />
              <Button shape="icon" size="sm" variant="ghost" icon="more" aria-label={t('showcase.button.more')} />
            </div>
          </div>
        </div>
      </Section>

      <Section title={t('showcase.section.input')}>
        <div className={styles.fields}>
          <Input label={t('showcase.input.title')} placeholder={t('showcase.input.titlePlaceholder')} />
          <Input label={t('showcase.input.amount')} prefix="$" suffix="USD" placeholder="0.00" />
          <Input label={t('showcase.input.customer')} isOptional placeholder={t('showcase.input.customerPlaceholder')} />
          <Input label={t('showcase.input.amount')} prefix="$" suffix="USD" defaultValue="0" isInvalid helperText={t('showcase.input.amountError', { amount: currencyWhole.format(0) })} />
          <Input label={t('showcase.input.disabled')} placeholder={t('showcase.input.disabledPlaceholder')} disabled />
          <Input label={t('showcase.input.withIcon')} icon="clock" helperText={t('showcase.input.helper')} />
        </div>
      </Section>

      <Section title={t('showcase.section.select')}>
        <div className={styles.fields}>
          <Select
            label={t('showcase.select.expires')}
            defaultValue="7"
            options={[
              { value: '1', label: t('showcase.common.days1') },
              { value: '7', label: t('showcase.common.days7') },
              { value: '30', label: t('showcase.common.days30') },
            ]}
          />
          <Select label={t('showcase.select.withHelper')} helperText={t('showcase.select.helper')} options={[{ value: '7', label: t('showcase.common.days7') }]} />
          <Textarea label={t('showcase.select.note')} isOptional placeholder={t('showcase.select.notePlaceholder')} />
          <Textarea label={t('showcase.select.invalid')} isInvalid helperText={t('showcase.select.invalidHelper')} defaultValue={t('showcase.select.invalidValue')} />
        </div>
      </Section>

      <Section title={t('showcase.section.search')}>
        <div className={styles.fields}>
          <SearchInput aria-label={t('showcase.common.search')} />
          <SearchInput aria-label={t('showcase.common.search')} defaultValue={t('showcase.search.value')} />
          <SearchInput
            aria-label={t('showcase.search.withSuggestions')}
            placeholder={t('showcase.search.tryName')}
            suggestions={[
              { id: 'a', label: t('showcase.row.mina'), icon: 'user' },
              { id: 'b', label: t('showcase.person.leo'), icon: 'user' },
              { id: 'c', label: t('showcase.row.shoes'), icon: 'link' },
            ]}
          />
          <SearchInput aria-label={t('showcase.common.search')} isInvalid message={t('showcase.search.empty')} />
          <SearchInput aria-label={t('showcase.common.search')} disabled />
        </div>
      </Section>

      <Section title={t('showcase.section.toggle')}>
        <div className={styles.toggleGrid}>
          <Switch aria-label={t('showcase.toggle.switch')} />
          <Switch aria-label={t('showcase.toggle.switch')} defaultChecked />
          <Switch aria-label={t('showcase.toggle.switch')} disabled />
          <Switch aria-label={t('showcase.toggle.switch')} disabled defaultChecked />
          <Switch label={t('showcase.common.label')} />
          <Switch label={t('showcase.common.label')} defaultChecked />
          <Switch label={t('showcase.common.label')} disabled />
          <Switch label={t('showcase.common.label')} disabled defaultChecked />
          <Radio name="a" label={t('showcase.common.label')} />
          <Radio name="b" label={t('showcase.common.label')} defaultChecked />
          <Radio name="c" label={t('showcase.common.label')} disabled />
          <Radio name="d" label={t('showcase.common.label')} disabled defaultChecked />
          <Checkbox label={t('showcase.common.label')} />
          <Checkbox label={t('showcase.common.label')} defaultChecked />
          <Checkbox label={t('showcase.common.label')} disabled />
          <Checkbox label={t('showcase.common.label')} disabled defaultChecked />
        </div>
        <div className={styles.fields}>
          <Radio variant="card" name="kind" value="single" label={t('showcase.toggle.single')} description={t('showcase.toggle.singleHint')} checked={kind === 'single'} onChange={() => setKind('single')} />
          <Radio variant="card" name="kind" value="reusable" label={t('showcase.toggle.reusable')} description={t('showcase.toggle.reusableHint')} checked={kind === 'reusable'} onChange={() => setKind('reusable')} />
          <Checkbox label={t('showcase.toggle.phone')} description={t('showcase.toggle.phoneHint')} defaultChecked />
          <Checkbox label={t('showcase.toggle.expires')} checked={expires} onChange={(event) => setExpires(event.target.checked)}>
            <Select
              aria-label={t('showcase.select.expires')}
              options={[
                { value: '7', label: t('showcase.common.days7') },
                { value: '30', label: t('showcase.common.days30') },
              ]}
            />
          </Checkbox>
        </div>
      </Section>

      <Section title={t('showcase.section.badge')}>
        <div className={styles.row}>
          <Badge tone="success" icon="check">
            {t('showcase.common.paid')}
          </Badge>
          <Badge tone="warning" icon="checkDouble">
            {t('showcase.common.opened')}
          </Badge>
          <Badge tone="neutral" icon="check">
            {t('showcase.common.notOpened')}
          </Badge>
          <Badge tone="brand" icon="link">
            {t('showcase.badge.reusable')}
          </Badge>
          <Badge tone="error" icon="alertCircle">
            {t('showcase.common.failed')}
          </Badge>
          <Badge tone="info">{t('showcase.badge.demo')}</Badge>
        </div>
      </Section>

      <Section title={t('showcase.section.tabs')}>
        <div className={styles.stack}>
          <Tabs
            label={t('showcase.tabs.label')}
            items={[
              { id: 'all', label: t('showcase.tabs.all'), count: count.format(65) },
              { id: 'opened', label: t('showcase.common.opened'), count: count.format(5), tone: 'warning' },
              { id: 'paid', label: t('showcase.common.paid'), count: count.format(48), tone: 'success' },
            ]}
            value={tab}
            onChange={setTab}
          />
          <div className={styles.row}>
            <SegmentedControl
              label={t('showcase.tabs.period')}
              value={period}
              onChange={setPeriod}
              options={[
                { value: 'daily', label: t('showcase.tabs.daily') },
                { value: 'weekly', label: t('showcase.tabs.weekly') },
                { value: 'monthly', label: t('showcase.tabs.monthly') },
              ]}
            />
            <SegmentedControl
              label={t('showcase.tabs.size')}
              value={device}
              onChange={setDevice}
              options={[
                { value: 'phone', label: t('showcase.tabs.phone'), icon: 'phone', isIconOnly: true },
                { value: 'desktop', label: t('showcase.tabs.desktop'), icon: 'monitor', isIconOnly: true },
              ]}
            />
          </div>
        </div>
      </Section>

      <Section title={t('showcase.section.stat')}>
        <StatGroup>
          <Stat
            tone="blue"
            icon="cash"
            label={t('showcase.stat.collected')}
            value={currency.format(8240.5)}
            chip={
              <>
                <Icon name="arrowUp" size={14} />
                {percent.format(0.12)}
              </>
            }
            detail={t('showcase.stat.vsOctober')}
          />
          <Stat tone="green" icon="checkCircle" label={t('showcase.stat.payments')} value={count.format(64)} chip={t('showcase.stat.failedTries')} detail={t('showcase.stat.paidLater')} />
          <Stat tone="amber" icon="hourglass" label={t('showcase.stat.waiting')} value={currency.format(1849)} chip={t('showcase.stat.linksCount')} detail={t('showcase.stat.outNow')} />
          <Stat tone="indigo" icon="bank" label={t('showcase.stat.nextPayout')} value={currency.format(1180)} chip={t('showcase.stat.arrivesTomorrow')} />
        </StatGroup>
        <StatGroup>
          <Stat variant="soft" tone="green" icon="checkCircle" label={t('showcase.stat.paidOutNov')} value={currency.format(8912.1)} chip={t('showcase.stat.payouts26')} detail={t('showcase.stat.softHint')} />
          <Stat variant="soft" tone="amber" icon="receipt" label={t('showcase.stat.fees')} value={currency.format(238.41)} chip={t('showcase.stat.ofSales')} />
          <Stat variant="soft" tone="indigo" icon="calendar" label={t('showcase.stat.avgPayout')} value={currency.format(342.77)} chip={t('showcase.stat.oneADay')} />
          <Stat variant="soft" tone="blue" icon="bank" label={t('showcase.stat.paidOutTotal')} value={currency.format(52310)} chip={t('showcase.stat.payouts161')} />
        </StatGroup>
        <StatGroup>
          <Stat label={t('showcase.stat.collected')} value={currency.format(8240.5)} detail={t('showcase.stat.plainHint')} />
          <Stat label={t('showcase.stat.payments')} value={count.format(64)} detail={t('showcase.stat.failedAndLater')} />
        </StatGroup>
      </Section>

      <Section title={t('showcase.section.statMetric')}>
        <StatGroup>
          <Stat
            variant="metric"
            tone="blue"
            icon="link"
            label={t('showcase.metric.totalLinks')}
            value={count.format(124)}
            trend={
              <>
                <Icon name="arrowUp" size={14} />
                +{percent.format(0.12)}
              </>
            }
            detail={t('showcase.metric.linksDetail')}
          />
          <Stat
            variant="metric"
            tone="green"
            icon="cash"
            label={t('showcase.metric.totalCollected')}
            value={currency.format(48292)}
            trend={
              <>
                <Icon name="arrowUp" size={14} />
                +{percent.format(0.24)}
              </>
            }
            detail={t('showcase.metric.paymentsDetail', { count: 3410 })}
            aside={t('showcase.metric.avg', { amount: currency.format(141.61) })}
          />
          <Stat variant="metric" tone="amber" icon="chartLine" label={t('showcase.metric.conversion')} value={percentOne.format(0.048)} trend={'−' + percentOne.format(0.006)} trendTone="error" detail={t('showcase.metric.conversionDetail')} aside={t('showcase.metric.conversionAside')} />
          <Stat variant="metric" tone="neutral" icon="eye" label={t('showcase.metric.views')} value={compact.format(94200)} unit={t('showcase.metric.days30')} detail={t('showcase.metric.mobile')} aside={t('showcase.metric.desktop')} />
        </StatGroup>
      </Section>

      <Section title={t('showcase.section.dateRange')}>
        <DateRangePicker
          autoFocus={false}
          min={new Date(2026, 8, 14)}
          max={new Date(2026, 10, 27)}
          today={new Date(2026, 10, 27)}
          presets={[
            { label: t('showcase.range.last7'), from: new Date(2026, 10, 21), to: new Date(2026, 10, 27) },
            { label: t('showcase.range.last30'), from: new Date(2026, 9, 29), to: new Date(2026, 10, 27) },
          ]}
          onApply={() => undefined}
          onCancel={() => undefined}
        />
      </Section>

      <Section title={t('showcase.section.dateTime')}>
        <DateTimePickerDemo label={t('showcase.dateTime.label')} />
      </Section>

      <Section title={t('showcase.section.bar')}>
        <BarChart
          labels={weekdays}
          barLabel={t('showcase.bar.collected')}
          values={[420, 380, 510, 260, 470, 690, 540]}
          formatValue={(value) => currency.format(value)}
          line={{ label: t('showcase.bar.payments'), values: [6, 5, 7, 3, 6, 11, 8], formatValue: (value) => count.format(value) }}
          highlightIndex={5}
          height={220}
          summary={t('showcase.bar.summary')}
        />
      </Section>

      <Section title={t('showcase.section.donut')}>
        <DonutChart
          slices={[
            { id: 'a', label: t('showcase.donut.yoga'), value: 1240, note: t('showcase.donut.payments', { count: 82 }) },
            { id: 'b', label: t('showcase.donut.logo'), value: 830, note: t('showcase.donut.payments', { count: 2 }) },
            { id: 'c', label: t('showcase.donut.cake'), value: 512, note: t('showcase.donut.payments', { count: 8 }) },
            { id: 'other', label: t('showcase.donut.other'), value: 1460 },
          ]}
          otherId="other"
          formatValue={(value) => currency.format(value)}
          centerLabel={t('showcase.donut.center')}
          getHref={(slice) => (slice.id === 'other' ? undefined : `#/links?q=${encodeURIComponent(slice.label)}`)}
          summary={t('showcase.donut.summary')}
        />
      </Section>

      <Section title={t('showcase.section.card')}>
        <Card
          title={t('showcase.card.title')}
          subtitle={t('showcase.card.subtitle')}
          actions={
            <Button variant="ghost" color="primary" size="sm">
              {t('showcase.card.viewAll')}
            </Button>
          }
          footer={<span>{t('showcase.card.footer')}</span>}
        >
          <p>
            {t('showcase.card.body')}{' '}
            <Badge tone="success" hasDot>
              {t('showcase.common.paid')}
            </Badge>{' '}
            <Badge tone="error" hasDot>
              {t('showcase.common.failed')}
            </Badge>
          </p>
        </Card>
      </Section>

      <Section title={t('showcase.section.line')}>
        <LineChart
          summary={t('showcase.line.summary')}
          labels={chartLabels}
          ticks={[
            { index: 0, label: nov(1) },
            { index: 7, label: nov(8) },
            { index: 13, label: nov(14) },
          ]}
          series={[
            { id: 'nov', label: t('showcase.line.november'), values: chartValues, variant: 'primary' },
            { id: 'oct', label: t('showcase.line.october'), values: chartCompare, variant: 'compare' },
          ]}
          formatValue={(value) => currency.format(value)}
          formatTick={(value) => currencyWhole.format(value)}
          highlightIndex={9}
          highlightNote={t('showcase.line.note', { date: nov(10), count: 9 })}
          describe={() => t('showcase.line.describe')}
          height={220}
        />
      </Section>

      <Section title={t('showcase.section.setup')}>
        <div className={styles.stack}>
          <SetupChecklist
            title={t('showcase.setup.title')}
            steps={[
              { id: '1', title: t('showcase.setup.step1'), description: t('showcase.setup.step1Hint'), isDone: true },
              { id: '2', title: t('showcase.setup.step2'), description: t('showcase.setup.step2Hint'), isDone: false, action: <Button size="sm">{t('showcase.setup.addAccount')}</Button> },
              { id: '3', title: t('showcase.setup.step3'), description: t('showcase.setup.step3Hint'), isDone: false },
            ]}
          />
          <EmptyState title={t('showcase.empty.title')} description={t('showcase.empty.body')} action={<Button icon="plus">{t('showcase.common.createLink')}</Button>} />
        </div>
      </Section>

      <Section title={t('showcase.section.overlays')}>
        <div className={styles.row}>
          <Menu
            items={[
              { id: 'copy', label: t('showcase.common.copyLink'), icon: 'copy', onSelect: () => toast.show(t('showcase.menu.copied'), { tone: 'success' }) },
              { id: 'pin', label: t('showcase.menu.pin'), icon: 'pin', onSelect: () => toast.show(t('showcase.menu.pinned')) },
              { id: 'off', label: t('showcase.menu.turnOff'), icon: 'power', isDanger: true, onSelect: () => setIsDialogOpen(true) },
            ]}
          />
          <Button variant="outlined" color="secondary" onClick={() => setIsDialogOpen(true)}>
            {t('showcase.overlay.openDialog')}
          </Button>
          <Button variant="outlined" color="secondary" onClick={() => setIsDrawerOpen(true)}>
            {t('showcase.overlay.openDrawer')}
          </Button>
          <Button variant="outlined" color="secondary" onClick={() => toast.show(t('showcase.overlay.reminderCopied'), { tone: 'success' })}>
            {t('showcase.overlay.showToast')}
          </Button>
          <Button variant="outlined" color="secondary" onClick={() => toast.show(t('showcase.overlay.copyFailed'), { tone: 'error' })}>
            {t('showcase.overlay.errorToast')}
          </Button>
        </div>
        <Dialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          title={t('showcase.dialog.title')}
          description={t('showcase.dialog.body')}
          actions={
            <>
              <Button variant="outlined" color="secondary" onClick={() => setIsDialogOpen(false)}>
                {t('showcase.dialog.keep')}
              </Button>
              <Button onClick={() => setIsDialogOpen(false)}>{t('showcase.menu.turnOff')}</Button>
            </>
          }
        />
        <Drawer
          variant="modal"
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          title={currency.format(129)}
          description={t('showcase.drawer.description', { date: dateTime.format(new Date(2026, 10, 26, 14, 12)) })}
          footer={
            <Button variant="outlined" color="secondary" onClick={() => setIsDrawerOpen(false)}>
              {t('showcase.drawer.openLink')}
            </Button>
          }
        >
          <Badge tone="success" icon="check">
            {t('showcase.common.paid')}
          </Badge>
        </Drawer>
      </Section>

      <Section title={t('showcase.section.pagination')}>
        <div className={styles.stack}>
          <Pagination page={page} pageCount={12} onPageChange={setPage} />
          <Pagination variant="compact" page={compactPage} pageCount={12} onPageChange={setCompactPage} />
        </div>
      </Section>

      <Section title={t('showcase.section.sidebar')}>
        <div className={styles.sidebarDemo}>
          <Sidebar
            items={sidebarItems}
            footerItems={[{ id: 'settings', label: t('showcase.sidebar.settings'), icon: 'sliders' }]}
            activeId={activeId}
            onSelect={setActiveId}
            brand={<strong>Paylo</strong>}
            footer={<span>{t('showcase.sidebar.account')}</span>}
          />
        </div>
      </Section>

      <Section title={t('showcase.section.table')}>
        <Table
          caption={t('showcase.common.paymentLinks')}
          columns={columns}
          rows={rows}
          getRowKey={(row) => row.id}
          onRowClick={(row) => toast.show(t('showcase.table.open', { title: row.title }))}
          getRowLabel={(row) => t('showcase.table.open', { title: row.title })}
          hasRowNumbers
          toolbar={
            <>
              <Filter
                title={t('showcase.table.filter')}
                options={[
                  { id: 'opened', label: t('showcase.common.opened'), count: count.format(1), tone: 'warning' },
                  { id: 'paid', label: t('showcase.common.paid'), count: count.format(1), tone: 'success' },
                  { id: 'expired', label: t('showcase.common.expired'), count: count.format(2) },
                ]}
                value={filter}
                onChange={setFilter}
              />
              <div className={styles.toolbarSearch}>
                <SearchInput aria-label={t('showcase.search.links')} placeholder={t('showcase.search.links')} />
              </div>
            </>
          }
          footer={<Pagination page={page} pageCount={12} onPageChange={setPage} />}
        />
      </Section>

      <Section title={t('showcase.section.icons')}>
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
