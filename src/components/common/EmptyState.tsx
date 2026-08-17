interface EmptyStateProps {
  title: string;
  description?: string;
}

const EmptyState = ({ title, description }: EmptyStateProps) => {
  return (
    <div className="state-panel">
      <p className="state-panel-title">{title}</p>
      {description && <p className="state-panel-description">{description}</p>}
    </div>
  );
};

export default EmptyState;
