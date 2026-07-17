async function getHealthData() {
  return {
    status: "OK",
    service: "AI Tool Settings App",
    timestamp: new Date().toISOString(),
  };
}

export default async function HealthPage() {
  const health = await getHealthData();

  return (
    <div>
      <h1>Health Check Page</h1>

      <p>Status: {health.status}</p>
      <p>Service: {health.service}</p>
      <p>Time: {health.timestamp}</p>
    </div>
  );
}