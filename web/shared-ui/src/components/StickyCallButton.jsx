const StickyCallButton = ({ phone }) => {
  if (!phone) return null;

  return (
    <a
      href={`tel:${phone}`}
      className="fixed bottom-5 right-5 z-40
                 bg-green-600 hover:bg-green-700
                 text-white px-5 py-3 rounded-full
                 shadow-lg transition-colors"
    >
      📞 Call Us
    </a>
  );
};

export default StickyCallButton;