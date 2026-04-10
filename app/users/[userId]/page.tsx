export default async function UserDetails({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params;
  return <h1>User ID: {userId}</h1>;
}