import { useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getDashboardApi } from '../../api/dashboard.api';
import {
  AnimatedCounter,
  ChartCard,
  DashboardStatCard,
  EmptyState,
  LoadingSkeleton,
  PastelInfoCard,
  QuickActionCard,
} from '../../components/ui';

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const money = (value) =>
  `₹${Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

function useLanguage() {
  const [language, setLanguage] = useState(
    () => localStorage.getItem('dairy-app-language') || 'hi',
  );
  useEffect(() => {
    const sync = (event) =>
      setLanguage(event.detail || localStorage.getItem('dairy-app-language') || 'hi');
    window.addEventListener('dairy-language-change', sync);
    return () => window.removeEventListener('dairy-language-change', sync);
  }, []);
  return language;
}

const quickActions = [
  { to: '/customers', icon: '👥', hi: 'नया ग्राहक', en: 'Add customer', tone: 'mint' },
  { to: '/animals', icon: '🐄', hi: 'पशु जोड़ें', en: 'Add animal', tone: 'sky' },
  { to: '/milk-production', icon: '🥛', hi: 'दूध दर्ज करें', en: 'Record milk', tone: 'yellow' },
  { to: '/milk-delivery', icon: '🚚', hi: 'डिलीवरी', en: 'Delivery', tone: 'peach' },
  { to: '/bills', icon: '🧾', hi: 'बिल देखें', en: 'View bills', tone: 'lavender' },
  { to: '/voice-assistant', icon: '🎙️', hi: 'वॉइस', en: 'Voice', tone: 'pink' },
];

export default function Dashboard() {
  const language = useLanguage();
  const isHindi = language === 'hi';
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await getDashboardApi(year, month);
        if (active) setDashboard(data);
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              (isHindi ? 'डैशबोर्ड लोड नहीं हो पाया।' : 'Failed to load dashboard.'),
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [year, month, isHindi]);

  const charts = useMemo(() => {
    const production = Number(dashboard?.production?.totalLiters || 0);
    const delivery = Number(dashboard?.delivery?.totalLiters || 0);
    const maxMilk = Math.max(production, delivery, 1);
    const billing = Number(dashboard?.billing?.totalBilling || 0);
    const collected = Number(dashboard?.billing?.totalCollected || 0);
    const pending = Number(dashboard?.billing?.totalPending || 0);
    const collectPct = billing > 0 ? Math.round((collected / billing) * 100) : 0;
    return {
      production,
      delivery,
      productionPct: Math.round((production / maxMilk) * 100),
      deliveryPct: Math.round((delivery / maxMilk) * 100),
      billing,
      collected,
      pending,
      collectPct,
    };
  }, [dashboard]);

  if (loading) return <LoadingSkeleton variant="dashboard" />;

  if (error) {
    return (
      <Alert variant="danger">
        {Array.isArray(error) ? error.join(', ') : error}
      </Alert>
    );
  }

  if (!dashboard) {
    return (
      <EmptyState
        icon="📋"
        title={isHindi ? 'कोई डेटा नहीं' : 'No dashboard data'}
        description={
          isHindi
            ? 'इस महीने का सारांश उपलब्ध नहीं है।'
            : 'No summary is available for this month yet.'
        }
      />
    );
  }

  const customers = dashboard.customers || {};
  const animals = dashboard.animals || {};
  const production = dashboard.production || {};
  const delivery = dashboard.delivery || {};
  const billing = dashboard.billing || {};
  const payments = dashboard.payments || {};
  const todayLabel = now.toLocaleDateString(isHindi ? 'hi-IN' : 'en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="ed-dashboard ed-page">
      <section className="ed-dash-hero">
        <div className="ed-hero-panel">
          <span className="ed-kicker" style={{ background: '#fff4d6' }}>
            {isHindi ? 'मुख्य पृष्ठ' : 'Dashboard'}
          </span>
          <h1>
            {isHindi
              ? 'राम राम सा! आज का फार्म कैसा चल रहा है?'
              : 'Welcome back — here is your farm pulse'}
          </h1>
          <p>
            {todayLabel}.{' '}
            {isHindi
              ? 'दूध, डिलीवरी, बिल और भुगतान — सबका रंगीन सारांश।'
              : 'Colourful live summary of milk, deliveries, bills and payments.'}
          </p>
          <div className="ed-hero-actions">
            <Link className="ed-hero-btn" to="/milk-production">
              🥛 {isHindi ? 'दूध दर्ज करें' : 'Record milk'}
            </Link>
            <Link className="ed-hero-btn" to="/milk-delivery">
              🚚 {isHindi ? 'डिलीवरी' : 'Delivery'}
            </Link>
            <Link className="ed-hero-btn" to="/payments">
              ₹ {isHindi ? 'भुगतान' : 'Payments'}
            </Link>
          </div>
        </div>

        <div className="ed-period-card">
          <label htmlFor="dashboard-month">
            {isHindi ? 'हिसाब का महीना' : 'Reporting month'}
          </label>
          <div className="ed-period-selects">
            <select
              id="dashboard-month"
              className="form-select"
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
            >
              {monthNames.map((name, index) => (
                <option key={name} value={index + 1}>
                  {isHindi
                    ? new Date(2025, index, 1).toLocaleDateString('hi-IN', {
                        month: 'long',
                      })
                    : name}
                </option>
              ))}
            </select>
            <select
              className="form-select"
              aria-label="Year"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
            >
              {[year - 2, year - 1, year, year + 1].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <p className="ed-chart-sub mt-3 mb-0">
            {isHindi
              ? 'महीना बदलते ही कार्ड और चार्ट अपडेट होते हैं।'
              : 'Cards and charts refresh when the period changes.'}
          </p>
        </div>
      </section>

      <section className="ed-kpi-grid ed-kpi-grid--6" aria-label={isHindi ? 'मुख्य आँकड़े' : 'Key metrics'}>
        <DashboardStatCard
          tone="mint"
          icon="👥"
          label={isHindi ? 'कुल ग्राहक' : 'Total customers'}
          value={<AnimatedCounter value={customers.total || 0} />}
          note={`${customers.active || 0} ${isHindi ? 'चालू' : 'active'}`}
        />
        <DashboardStatCard
          tone="sky"
          icon="🐄"
          label={isHindi ? 'कुल पशु' : 'Total animals'}
          value={<AnimatedCounter value={animals.total || 0} />}
          note={`${animals.active || 0} ${isHindi ? 'चालू' : 'active'}`}
        />
        <DashboardStatCard
          tone="yellow"
          icon="🥛"
          label={isHindi ? 'दूध उत्पादन' : 'Milk produced'}
          value={
            <AnimatedCounter
              value={production.totalLiters || 0}
              decimals={2}
              suffix=" L"
            />
          }
          note={`${Number(production.morningLiters || 0).toFixed(1)} L AM · ${Number(
            production.eveningLiters || 0,
          ).toFixed(1)} L PM`}
        />
        <DashboardStatCard
          tone="peach"
          icon="🚚"
          label={isHindi ? 'दूध डिलीवरी' : 'Milk delivered'}
          value={
            <AnimatedCounter
              value={delivery.totalLiters || 0}
              decimals={2}
              suffix=" L"
            />
          }
          note={money(delivery.totalAmount)}
        />
        <DashboardStatCard
          tone="pink"
          icon="⏳"
          label={isHindi ? 'बाकी भुगतान' : 'Pending payments'}
          value={
            <AnimatedCounter
              value={billing.totalPending || 0}
              decimals={2}
              prefix="₹"
            />
          }
          note={`${payments.pendingCustomers || 0} ${
            isHindi ? 'ग्राहक बाकी' : 'customers pending'
          }`}
        />
        <DashboardStatCard
          tone="lavender"
          icon="💰"
          label={isHindi ? 'मासिक राजस्व' : 'Monthly revenue'}
          value={
            <AnimatedCounter
              value={billing.totalBilling || 0}
              decimals={2}
              prefix="₹"
            />
          }
          note={`${isHindi ? 'जमा' : 'Collected'} ${money(billing.totalCollected)}`}
        />
      </section>

      <section className="ed-dash-split">
        <ChartCard
          title={isHindi ? 'उत्पादन बनाम डिलीवरी' : 'Production vs delivery'}
          subtitle={
            isHindi
              ? 'इस महीने का दूध प्रवाह'
              : 'Milk flow for the selected month'
          }
        >
          <div className="ed-bars" key={`bars-${year}-${month}-${charts.productionPct}-${charts.deliveryPct}`}>
            <div className="ed-bar-row">
              <span>{isHindi ? 'उत्पादन' : 'Production'}</span>
              <div className="ed-bar-track">
                <div
                  className="ed-bar-fill is-prod"
                  style={{ '--bar-width': `${charts.productionPct}%` }}
                />
              </div>
              <strong>{charts.production.toFixed(1)} L</strong>
            </div>
            <div className="ed-bar-row">
              <span>{isHindi ? 'डिलीवरी' : 'Delivery'}</span>
              <div className="ed-bar-track">
                <div
                  className="ed-bar-fill is-del"
                  style={{ '--bar-width': `${charts.deliveryPct}%` }}
                />
              </div>
              <strong>{charts.delivery.toFixed(1)} L</strong>
            </div>
          </div>
        </ChartCard>

        <ChartCard
          title={isHindi ? 'राजस्व अवलोकन' : 'Revenue overview'}
          subtitle={isHindi ? 'जमा प्रतिशत' : 'Collection progress'}
        >
          <div className="ed-ring-wrap">
            <div
              key={`ring-${year}-${month}-${charts.collectPct}`}
              className="ed-ring"
              style={{ '--p': charts.collectPct }}
              aria-label={`${charts.collectPct}% collected`}
            >
              <div className="ed-ring-inner">
                <strong>
                  <AnimatedCounter value={charts.collectPct} suffix="%" />
                </strong>
                <span>{isHindi ? 'जमा' : 'collected'}</span>
              </div>
            </div>
            <div className="ed-legend">
              <div className="ed-legend-item">
                <span>{isHindi ? 'कुल बिल' : 'Billing'}</span>
                <strong>{money(charts.billing)}</strong>
              </div>
              <div className="ed-legend-item tone-sky">
                <span>{isHindi ? 'जमा' : 'Collected'}</span>
                <strong>{money(charts.collected)}</strong>
              </div>
              <div className="ed-legend-item tone-peach">
                <span>{isHindi ? 'बाकी' : 'Pending'}</span>
                <strong>{money(charts.pending)}</strong>
              </div>
            </div>
          </div>
        </ChartCard>
      </section>

      <section className="ed-dash-split">
        <PastelInfoCard
          tone="cream"
          title={isHindi ? 'भुगतान सारांश' : 'Payment summary'}
          subtitle={isHindi ? 'ग्राहक स्थिति' : 'Customer payment status'}
        >
          <div className="ed-kpi-grid ed-kpi-grid--3">
            <DashboardStatCard
              tone="mint"
              icon="✓"
              label={isHindi ? 'पूरा भुगतान' : 'Paid'}
              value={<AnimatedCounter value={payments.paidCustomers || 0} />}
            />
            <DashboardStatCard
              tone="yellow"
              icon="◐"
              label={isHindi ? 'आंशिक' : 'Partial'}
              value={<AnimatedCounter value={payments.partialCustomers || 0} />}
            />
            <DashboardStatCard
              tone="pink"
              icon="○"
              label={isHindi ? 'बाकी' : 'Pending'}
              value={<AnimatedCounter value={payments.pendingCustomers || 0} />}
            />
          </div>
        </PastelInfoCard>

        <PastelInfoCard
          tone="sky"
          title={isHindi ? 'हाल की गतिविधि' : 'Recent activity'}
          subtitle={
            isHindi
              ? 'विस्तृत इतिहास मॉड्यूल पेजों पर है'
              : 'Detailed history lives on module pages'
          }
        >
          <EmptyState
            icon="📒"
            title={isHindi ? 'डिलीवरी / भुगतान इतिहास' : 'Delivery / payment history'}
            description={
              isHindi
                ? 'डैशबोर्ड API हाल के रिकॉर्ड नहीं भेजता। असली इतिहास के लिए नीचे के पेज खोलें।'
                : 'The dashboard API does not return recent rows. Open the modules below for real history.'
            }
            action={
              <div className="d-flex flex-wrap gap-2 justify-content-center">
                <Link className="ed-hero-btn" to="/milk-delivery">
                  {isHindi ? 'डिलीवरी' : 'Deliveries'}
                </Link>
                <Link className="ed-hero-btn" to="/payments">
                  {isHindi ? 'भुगतान' : 'Payments'}
                </Link>
              </div>
            }
          />
        </PastelInfoCard>
      </section>

      <div className="ed-section-head">
        <div>
          <span className="ed-kicker">{isHindi ? 'त्वरित कार्य' : 'Quick actions'}</span>
          <h2>{isHindi ? 'आज का काम शुरू करें' : 'Jump into today’s work'}</h2>
        </div>
        <span className="ed-section-note">
          {isHindi ? 'रंगीन शॉर्टकट कार्ड' : 'Colourful shortcut cards'}
        </span>
      </div>

      <section className="ed-quick-grid">
        {quickActions.map((action) => (
          <QuickActionCard
            key={action.to}
            to={action.to}
            icon={action.icon}
            tone={action.tone}
            title={isHindi ? action.hi : action.en}
          />
        ))}
      </section>
    </div>
  );
}
