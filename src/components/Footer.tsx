import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">
            Get the FreshCart app
          </h2>
          <p className="text-gray-600 mb-6">
            We will send you a link, open it on your phone to download the app.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <input
              type="email"
              placeholder="Email ..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
            />
            <button className="bg-green-600 text-white px-6 md:px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all duration-200 whitespace-nowrap shadow-md hover:shadow-lg">
              Share App Link
            </button>
          </div>

          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Payment Partners */}
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <span className="text-gray-700 font-medium">
                Payment Partners
              </span>
              <div className="flex space-x-2">
                <Image
                  src="/images/AmazonPayLogo.png"
                  alt="Amazon Pay"
                  width={48}
                  height={32}
                  className="object-contain"
                />
                <Image
                  src="/images/AmericanExpressLogo.png"
                  alt="American Express"
                  width={48}
                  height={32}
                  className="object-contain"
                />
                <Image
                  src="/images/MasterCardLogo.png"
                  alt="MasterCard"
                  width={48}
                  height={32}
                  className="object-contain"
                />
                <Image
                  src="/images/PayPalLogo.png"
                  alt="PayPal"
                  width={48}
                  height={32}
                  className="object-contain"
                />
              </div>
            </div>

            {/* App Store / Google Play */}
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <span className="text-gray-700 font-medium">
                Get deliveries with FreshCart
              </span>
              <div className="flex space-x-2">
                <Image
                  src="/images/AppStoreLogo.png"
                  alt="App Store"
                  width={96}
                  height={32}
                  className="object-contain"
                />
                <Image
                  src="/images/GooglePlayLogo.png"
                  alt="Google Play"
                  width={96}
                  height={32}
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          <div className="text-center mt-8 pt-6 border-t border-gray-200">
            <p className="text-gray-600">
              &copy; 2024 FreshCart. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
