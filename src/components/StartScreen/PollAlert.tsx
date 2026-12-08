import { Card, Alert } from 'react-bootstrap';

export function PollAlert({
  variant,
  message,
}: {
  variant: 'warning' | 'danger';
  message: string;
}) {
  return (
    <Card className="poll-card">
      <Alert variant={variant}>
        <span>{message}</span>
      </Alert>
    </Card>
  );
}
