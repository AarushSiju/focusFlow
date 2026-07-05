import { useApp } from '../context/useApp';
import { useToast } from '../context/useToast';
import { CheckIcon } from '../components/Icons';

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: '₹0',
    period: 'forever',
    features: [
      'Solo & public focus rooms',
      'Focus points & milestones',
      'Up to 3 friends',
      'Basic session history',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '₹149',
    period: 'per month',
    features: [
      'Unlimited private rooms',
      'Unlimited friends',
      'Custom milestone intervals',
      'Full session history & stats',
      'Priority room hosting',
    ],
    highlight: true,
  },
];

export default function Subscriptions() {
  const { user, updateUser } = useApp();
  const { showToast } = useToast();

  function handleSelect(planId) {
    if (planId === user.plan) return;
    updateUser({ plan: planId });
    showToast(planId === 'pro' ? 'Welcome to FocusFlow Pro.' : 'Switched to the Free plan.');
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Subscriptions</h2>
          <p>Choose the plan that matches how you focus.</p>
        </div>
      </div>

      <div className="plan-grid">
        {plans.map((plan) => (
          <div key={plan.id} className={`card card-pad plan-card ${plan.highlight ? 'plan-card--highlight' : ''}`}>
            {plan.highlight && <span className="plan-card__tag">Most popular</span>}
            <h3 className="plan-card__name">{plan.name}</h3>
            <p className="plan-card__price">
              {plan.price} <span>/ {plan.period}</span>
            </p>
            <ul className="plan-card__features">
              {plan.features.map((f) => (
                <li key={f}>
                  <CheckIcon /> {f}
                </li>
              ))}
            </ul>
            <button
              className={`btn btn--full ${plan.id === user.plan ? 'btn--ghost' : 'btn--primary'}`}
              onClick={() => handleSelect(plan.id)}
              disabled={plan.id === user.plan}
            >
              {plan.id === user.plan ? 'Current plan' : `Switch to ${plan.name}`}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
