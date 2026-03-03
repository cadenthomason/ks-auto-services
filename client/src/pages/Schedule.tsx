import Contact from "./Contact";

// For this implementation, Schedule is functionally identical to Contact
// but we route to it separately so we could customize it later if needed 
// (e.g. adding date pickers). For now, the Contact form serves as the intake.
export default function Schedule() {
  return (
    <div className="min-h-screen">
      <div className="mt-20 pt-4 pb-4 bg-primary/10 text-center border-b border-primary/20">
        <p className="text-primary font-medium">You are booking an appointment.</p>
      </div>
      <Contact />
    </div>
  );
}
