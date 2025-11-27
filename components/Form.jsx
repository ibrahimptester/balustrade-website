import React from "react";

const Form = () => {
  return (
    <form action="" className="bg-white p-6 rounded-md shadow">
      <h3 className="text-xl md:text-3xl font-semibold mb-4">
        Get <span className="text-orange-500">Express Quote</span>
      </h3>
      <p className="text-gray-600 mb-4">
        Have our team call you back with your custom quote. Send in your details below.
      </p>

      {/* Name + Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium">Name *</label>
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="w-full border border-gray-300 rounded p-2"
          />
        </div>

        <div>
          <label className="block font-medium">Email *</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full border rounded p-2  border-gray-300"
          />
        </div>
      </div>

      {/* Phone Number */}
      <div className="mt-4">
        <label className="block font-medium">Phone Number *</label>
        <input
          type="number"
          name="number"
          placeholder="Phone Number"
          className="w-full border rounded p-2  border-gray-300"
        />
      </div>

      {/* Service Needed + Address */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {/* DROPDOWN MENU */}
        <div>
          <label className="block font-medium">What Do You Need Done? *</label>
          <select
            name="service"
            className="w-full h-11 border rounded p-2  border-gray-300 text-black/85"
            defaultValue=""
          >
            <option value="" disabled>Select service</option>
            <option value="Handrails">Handrails</option>
            <option value="Wire Railings">Wire Railings</option>
            <option value="Driveway Gates">Driveway Gates</option>
            <option value="Aluminium Railings">Aluminium Railings</option>
            <option value="Glass Railings">Glass Railings</option>
            <option value="Fencing">Fencing</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block font-medium">Work Installation Address *</label>
          <input
            type="text"
            name="address"
            placeholder="88 Rosedale Avenue, Greenacre  border-gray-300"
            className="w-full border rounded p-2  border-gray-300"
          />
        </div>
      </div>

      <button className="bg-orange-500 px-6 py-3 rounded-lg text-white hover:bg-orange-700 hover:cursor-pointer mt-10 font-bold">Get Express Quote</button>
    </form>
  );
};

export default Form;
