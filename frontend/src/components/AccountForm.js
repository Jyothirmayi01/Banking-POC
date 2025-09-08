export default function AccountForm({ fields, onSubmit }) {
  return (
    <form
      onSubmit={onSubmit}
      className="bg-white p-6 shadow rounded-xl max-w-md mx-auto mt-6"
    >
      {fields.map((field, i) => (
        <div key={i} className="mb-4">
          <label className="block mb-1 font-medium">{field.label}</label>
          <input
            type={field.type || "text"}
            name={field.name}
            required
            className="w-full p-2 border rounded"
          />
        </div>
      ))}
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Submit
      </button>
    </form>
  );
}
 