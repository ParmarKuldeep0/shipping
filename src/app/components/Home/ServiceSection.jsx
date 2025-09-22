"use client";
import React from "react";
import Link from "next/link"; // Import Link from Next.js
import "../../styles/services.scss";

const ServiceSection = () => {
  const services = [
    {
      id: 1,
      title: "Freight Forwarding",
      image: "/img/service/ocean-freight.jpg",
      link: "/services/freight-forwarding",
    },
    {
      id: 2,
      title: "Transportation",
      image: "/img/service/air-freight.jpg",
      link: "/services/transportation",
    },
    {
      id: 3,
      title: "Customs Clearance",
      image: "/img/service/custom-clearance.jpg",
      link: "/services/custom-clearance",
    },
    {
      id: 4,
      title: "Warehousing",
      image: "/img/service/warehouse.jpg",
      link: "/services/warehousing",
    },
    {
      id: 5,
      title: "Chartering",
      image: "/img/service/project-cargo.jpg",
      link: "/services/chartering",
    },
  ];

  return (
    <>
      <div className="heading-title flex justify-center text-center mb-15">
        <h1>OUR SERVICES</h1>
      </div>
      <div className="container">
        {services.map((service) => (
          <Link href={service.link} key={service.id} className="card">
            <img src={service.image} alt={service.title} />
            <div className="card__head">{service.title}</div>
          </Link>
        ))}
      </div>
    </>
  );
};

export default ServiceSection;
