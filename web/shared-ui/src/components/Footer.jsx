const Footer = ({ abn = "To be provided" }) => {
  return (
    <footer className="bg-slate-900 text-white px-6 py-8">

      <div className="max-w-7xl mx-auto grid
                      grid-cols-1 md:grid-cols-2 gap-6">

        <div>
          <h2 className="text-2xl font-bold">AirVault</h2>

          <p className="text-gray-300 mt-2">
            Advanced Air Parts Pty Ltd
          </p>

          <p className="text-gray-300">
            HVAC and Refrigeration Spare Parts
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">
            Company Details
          </h3>

          <p>Guildford, NSW 2161, Australia</p>
          <p>ABN: {abn}</p>
        </div>

      </div>

      <div className="border-t border-gray-700
                      mt-6 pt-4 text-center text-sm">
        © {new Date().getFullYear()} AirVault.
        All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;