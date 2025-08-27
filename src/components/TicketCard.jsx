export default function TicketCard({
  title = "Ticket",
  description = "Description",
}) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
