import SystemStatus from '../SystemStatus';

export default function SystemStatusExample() {
  return (
    <div className="p-6 max-w-md">
      <SystemStatus 
        apiStatus="online"
        lastSync="06/01/2025 02:30"
        nextSync="07/01/2025 03:00"
        cronActive={true}
      />
    </div>
  );
}
