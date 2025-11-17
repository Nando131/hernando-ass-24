import Link from "next/link";
import { Button } from "antd";

export default function Home() {
  return (
    <div>
      <h1>Welcome</h1>
      <Link href="/students">
        <Button type="primary">Go to Students</Button>
      </Link>
    </div>
  );
}
