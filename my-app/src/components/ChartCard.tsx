import './ChartCard.css';

interface Props {
  title: string;
  children: React.ReactNode;
}

export const ChartCard = ({ title, children }: Props) => (
  <div className="chart-card">
    <h3>{title}</h3>
    <div className="chart-content">{children}</div>
  </div>
);
