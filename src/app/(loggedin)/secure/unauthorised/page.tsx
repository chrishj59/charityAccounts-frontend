export default async function Unauthorized() {
  console.log(`in unauthorized `);
  return (
    <main>
      <h1 className='text-red'>You do not have access to the page rquested</h1>
    </main>
  );
}
