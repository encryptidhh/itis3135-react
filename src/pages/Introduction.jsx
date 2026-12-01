function Introduction() {
  return (
    // Class applies standard layout containment, padding, and centering rules for the main content block.
    <main className="content-block">
      <h2>Introduction</h2>
      <h6>Hanniel Holness | Honorable Hummingbird</h6>
      <figure>
        {/* Class needed to round the photo */}
        <img className="figure" src="images/red-hand-mirror-selfie-1.png" width="300" height="400" alt="hanniel stands in front of a mirror, taking a selfie" />
        <figcaption>Me outisde my bathroom</figcaption>
      </figure>
      <p>Hi, my name is <a href="contract.html">Hanniel Holness</a>.
        I’m 21 years old, and a senior at UNCC, majoring in computer science.
        I’m a transfer student, having earned an Associate’s Degree before coming to Charlotte.
        I specialize in cybersecurity, so I’m aiming for an industry job that focuses on that after graduation.
      </p>
      <ul>
        <li><strong>Personal Background:</strong> I moved to NC from the UK 4 years ago.</li>
        <li><strong>Professional Background:</strong> I took an internship while at community college. I’m also working two jobs, including as an Instructional Assistant.</li>
        <li><strong>Academic Background:</strong> I have an Associates in Science degree. I’m also an early entry student
          for the Masters in Cybersecurity program
          (i.e., taking graduate and undergraduate courses at the same time).
        </li>
        <li><strong>Primary Computer Platform:</strong> A HP Envy Laptop</li>
        <li><strong>Primary Work Location: </strong> Home, or the library.</li>
        <li><strong>Primary Work Computer: </strong>HP ENVY 15.6” x360 2-in-1 Laptop, Microsoft Windows 11, Version 25H2</li>
        <li><strong>Alternate Computer &amp; Location:</strong>Using a computer from the library.</li>
        <li><strong>Courses I&apos;m taking &amp; Why: </strong>
          <ol>
            <li><strong>ITSC 3155 - (Software Engineering):</strong> Required course.</li>
            <li><strong><a href="contract.html">ITIS 3135 - (Front End Web App Development):</a></strong> Required course, needed for my cybersecurity major.</li>
            <li><strong>ITIS 6214 - (Usable Securtiy And Privacy):</strong> Graduate course, needed for cybersecurity</li>
            <li><strong>ITSC 3160 - (Database Design &amp; Implem):</strong> Required course - teaches SQL.</li>
          </ol>
        </li>
      </ul>
      <blockquote>
        “Just know that the earth is just a rock without the voices of art”
        <p>- Kendrick Lamar <em>(Pray, unreleased track)</em></p>
      </blockquote>
    </main>
  )
}

export default Introduction
