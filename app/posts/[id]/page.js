export default async function Page({params}) {
  const { id } = await params
  return (
    <div>
      This is the post: {id}
    </div>
  );
}