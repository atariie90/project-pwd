"use client"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Accor } from "@/components/form/accor"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">

      <nav className="flex justify-between items-center px-12 py-6">
        
        <div className="flex items-center space-x-2">
          <h1 className="text-3xl font-bold text-blue-900 select-none">Litaru</h1>
        </div>


        <div className="flex items-center space-x-10 text-gray-600 font-medium">
          <a href="#" className="hover:text-blue-900 transition">Home</a>
          <a href="#" className="hover:text-blue-900 transition">Category</a>
          <a href="#" className="hover:text-blue-900 transition">Authors</a>


          <Link href={"/login"}>
          <Button className="bg-blue-900 hover:bg-blue-800 text-white">Login</Button>
          </Link>
        </div>
      </nav>

      <br />
      <br />
      <br />
     
      <section className="flex flex-col md:flex-row items-center justify-between flex-1 px-12 md:px-24 mt-10">
        
        <div className="max-w-xl space-y-6">
          <h1 className="text-6xl font-bold text-blue-900 leading-tight">What’s your next read?</h1>

          <p className="text-blue-900 text-lg max-w-md"><span className="text-blue-900 font-bold">Litaru</span> is a digital library app by SMK Taruna Bhakti that helps students easily search and borrow books online easily.</p>
            <Link href={"/login"}>
            <Button className="bg-blue-900 hover:bg-blue-800 text-white">Explore Books</Button>
            </Link>
        </div> 

        
      </section>
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
       <section className="flex flex-col md:flex-row  flex-1 px-12 md:px-24 mt-10">

        <div className="mt-10 md:mt-0">
          <Image src="/assets/bgcwk.jpg" alt="" width={460} height={460} className="select-none"/>
        </div>

          <div className="max-w-xl space-y-6">
            <p className="text-gray-500 text-lg max-w-md">
            Litaru was created to help students of SMK Taruna Bhakti access the school library easily and digitally. Through this platform, students can search, borrow, and explore books anytime and anywhere in a simple and secure way. We believe that every student deserves convenient access to knowledge and the opportunity to grow through reading.</p>  
          </div>

       </section>
    
      <br />
      <br />
      <br />
      <br />
      <br />
     <footer className="mt-20 w-full bg-blue-900 text-white">
  <div className=" md:px-10 py-10 flex flex-col md:flex-row justify-between">

    
    <div className="space-y-3 max-w-sm">
      <h2 className="text-2xl font-bold">Information</h2>
      <p className="text-gray-100 text-sm">
        Your trusted digital library for exploring knowledge, stories, and inspiration.
      </p>
    </div>

   
    <div className="mt-8 md:mt-0">
      <h3 className="text-lg font-semibold mb-2">Contact</h3>

      <ul className="space-y-1 text-gray-100">
        <li>Email: support@litaru.com</li>
        <li>Phone: +62 812-3456-7890</li>
        <li>Address: Jl. Rarara No. 21, Indonesia</li>
      </ul>
    </div>

  </div>

  <div className="border-t border-blue-900 text-center py-4 text-gray-100 text-sm">
    © 2025 Litaru. All rights reserved.
  </div>
</footer>
    
    </div>

    
  )
}