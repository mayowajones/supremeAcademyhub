import OrderForm from "../components/OrderForm";
import SortDropdown from "../components/SortDropdown";

function noopSort() {
  // placeholder — Apply page doesn't list courses, but show dropdown for mobile
  console.log('sort clicked');
}

function ApplyTutor() {
  return (
    <div className="max-w-4xl mx-auto py-20 px-6">
      <div className="mb-6 block md:hidden">
        <SortDropdown onSort={noopSort} />
      </div>

      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-white mb-3">Course Application & Payment</h1>
        <p className="text-slate-300 max-w-2xl mx-auto">
          Complete your course registration by selecting your preferred course, adding payment details, and sharing the payment confirmation directly over WhatsApp.
        </p>
      </div>

      <OrderForm />
    </div>
  );
}

export default ApplyTutor;