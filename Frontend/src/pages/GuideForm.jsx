export default function GuideForm({ handleGuideChange, submitGuideDetails }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow w-96">

        <input name="phone" placeholder="Phone" onChange={handleGuideChange} className="w-full mb-3 p-2 border"/>
        <input name="language" placeholder="Language" onChange={handleGuideChange} className="w-full mb-3 p-2 border"/>
        <textarea name="description" placeholder="About you" onChange={handleGuideChange} className="w-full mb-3 p-2 border"/>

        <button onClick={submitGuideDetails} className="w-full bg-[#5C0A2E] text-white p-2">
          Continue
        </button>
      </div>
    </div>
  );
}