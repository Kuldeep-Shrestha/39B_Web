import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";
import heroImage from "../../assets/panda.webp";
export default function Hero() {
  return (
    <section id="top" className="bg-linear-to-b from-brand-50 to-white">
      <Container className="py-16 text-center sm:py-24">
        <p
          className="inline-block rounded-full bg-brand-100 px-3 py-1 text-sm
font-semibold text-brand-700"
        >
          Campus Management System
        </p>
        <h1
          className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900
sm:text-5xl lg:text-6xl"
        >
          Run your campus from one place
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          Manage students, courses and assignments with a fast, secure and easy
          to use portal that works on every screen.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button as={Link} to="/register" className="sm:min-w-44">
            Get started
          </Button>
          <Button as="a" href="#features" variant="outline">
            See features
          </Button>
        </div>
        <img
          src={heroImage}
          alt="Students walking across the campus"
          width="1200"
          height="800"
          fetchPriority="high"
          className="mx-auto mt-12 aspect-3/2 w-full max-w-3xl rounded-2xl
object-cover shadow-lg"
        />
      </Container>
    </section>
  );
}
