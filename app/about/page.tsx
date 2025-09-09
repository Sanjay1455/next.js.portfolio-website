import React from 'react'
import { FaCode, FaLaptopCode } from 'react-icons/fa'

const About = () => {
  return (
    <div className='container max-w-7xl mx-auto py-20'>
      <h1 className='text-4xl font-bold mb-8 text-center'>About Me</h1>

      {/*bio section*/}
      <section className='mb-16'>
        <p className='text-lg text-secondary max-w-3xl mx-auto text-center'>I&apos;m a passionate  Full stake developer with expertise in building moder web applications.With a strong foundation in both frontend and backend technologies, I create seamless user experience and robust server-side solutions</p>
      </section>

      {/*Skills section*/}
      <section className='mb-16'>
        <h2 className='section-title'>Skills</h2>
        <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          <div className='bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md'>
            <FaCode className='h-8 w-8 text-primary mb-4'/>
            <h3 className='text-xl font-semibold mb-2'>Frontend</h3>
            <ul className='text-secondary space-y-2'>
              <li>React/Next.js</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
              <li>HTML5 / CSS3</li> 
              <li>JavaScript</li>
            </ul>
          </div>

          <div className='bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md'>
            <FaLaptopCode className='h-8 w-8 text-primary mb-4'/>
            <h3 className='text-xl font-semibold mb-2'>Backend</h3>
            <ul className='text-secondary space-y-2'>
              <li>Node.js</li>
              <li>Express</li>
              <li>SQl</li>
              <li>MongoDB</li> 
              <li>Python Django</li>
            </ul>
          </div>

          <div className='bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md'>
            <FaLaptopCode className='h-8 w-8 text-primary mb-4'/>
            <h3 className='text-xl font-semibold mb-2'>Tools & Others</h3>
            <ul className='text-secondary space-y-2'>
              <li>Git / Github</li>
              <li>Cisco</li>
              <li>VsCode</li>
              <li>Oracle Box</li> 
            </ul>
          </div>

          <div className='bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md'>
            <FaLaptopCode className='h-8 w-8 text-primary mb-4'/>
            <h3 className='text-xl font-semibold mb-2'>Others</h3>
            <ul className='text-secondary space-y-2'>
              <li>CyberSecurity</li>
              <li>Networking</li> 
            </ul>
          </div>
        </div>
      </section>

      {/*Experience section*/}
      <section className='mb-16'>
        <h2 className='section-title'>Experience</h2>
        <div className='max-w-3xl mx-auto space-y-8'>
          <div className='bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md'>
          <h3 className='text-xl font-semibold mb-2'>Fresher</h3>
          <ul className='text-secondary space-y-2'>
            <li>Know about web,Python,C++ and Cybersecurity</li>
          </ul>
          </div>
        </div>
        </section>

        {/*Education section*/}
        
        <section className="mb-16">
          <h2 className="section-title">Education</h2>

          <div className="max-w-3xl mx-auto space-y-8">
            {/* Bachelor's */}
            <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                Pursuing Bachelor of Technology in Computer Science
              </h3>
              <p className="text-primary mb-2">College Name: DAVIET (2022-2026)</p>
              <p className="text-secondary">
                Undergraduation. Focused on Web Development
              </p>
            </div>

            {/* 12th Class */}
            <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">Completed 12th Class</h3>
              <p className="text-primary mb-2">
                School Name: D.S.S.D. Sr. Sec. School (2021-2022)
              </p>
              <p className="text-secondary">
                Completed with PCM (Non-Medical) Subjects
              </p>
            </div>

            {/* 10th Class */}
            <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">Completed 10th Class</h3>
              <p className="text-primary mb-2">
                School Name: D.S.S.D. Sr. Sec. School (2019-2020)
              </p>
              <p className="text-secondary">
                Completed with All Subjects under Punjab Board
              </p>
            </div>
          </div>
        </section>


    </div>
  )
}

export default About
