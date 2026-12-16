export const businessContact = {
  street: "272 N WW White Rd",
  city: "San Antonio",
  state: "TX",
  postalCode: "78219",
  country: "US",
  infoEmail: "info@jbtruckingservices.com",
  contactEmail: "contactus@jbtruckingservices.com",
  main: { display: "(210) 600-6816", number: "+12106006816" },
  mobile: { display: "(281) 236-0104", number: "+12812360104" },
};

export const businessAddress = `${businessContact.street}, ${businessContact.city}, ${businessContact.state} ${businessContact.postalCode}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(businessAddress)}`;
export const whatsappUrl = `https://wa.me/${businessContact.mobile.number.slice(1)}`;
