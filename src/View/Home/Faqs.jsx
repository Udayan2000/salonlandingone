import React from 'react'
import questionmark from "../../Images/questionmark.jpg";
const Faqs = () => {

  const faqslist = [
    {
      id: 1,
      questions: "What is Lorem Ipsum?",
      Answers: "This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text."
    },
    {
      id: 2,
      questions: "What is Lorem Ipsum?",
      Answers: "This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text."
    },
    {
      id: 3,
      questions: "What is Lorem Ipsum?",
      Answers: "This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text."
    },
    {
      id: 4,
      questions: "What is Lorem Ipsum?",
      Answers: "This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text.This is a dummy text."
    },
  ]

  // const handlefaqClick = () => {
  //   setFaqsshows(!faqsshows)
  // }
  return (
    <>
      <section className='faqsectionmain' id="faqs">
        <div className='saloncontainer'>
          <div className='sectiontxtppdiv'>
            <h4 className='sectiontxtpp'>Faq's</h4>
          </div>

          <div className='faqsmainsecdiv'>
            <div className='faqsmainsecdivflx'>
              <div className='faqsmainsecdivright'>
                <div className="faqsmainsecdivrightimg" >
                  <div className="faqsmainsecdivrightimgfrst">
                    <img src={questionmark} alt="..." />
                  </div>
                </div>
              </div>
              <div className='faqsmainsecdivleft'>
                <div>
                  <div className=''>
                    <h4 className='populartxtppquestxttp'>Popular Question</h4>
                    <p className='populartxtppquesdescttxttp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum debitis ipsam odit similique reprehenderit necessitatibus?</p>
                  </div>
                  <div className='accordionfaqdivbnf'>
                    <div class="accordion" id="accordionExample">
                      {faqslist.map((item, index) => {
                        const collapseId = `collapse${index}`;
                        const headingId = `heading${index}`;
                        return (
                          <div className="card" key={index}>
                            <div className="card-header" id={headingId} data-toggle="collapse" data-target={`#${collapseId}`} aria-expanded={index === 0 ? "true" : "false"}>
                              <span className="title">{item.questions}</span>
                              <span className="accicon"><i className="fas fa-angle-down rotate-icon"></i></span>
                            </div>
                            <div id={collapseId} className={`collapse ${index === 0 ? 'show' : ''}`} aria-labelledby={headingId} data-parent="#accordionExample">
                              <div className="card-body">
                                <p className='cardbdyanswrrsdtxtp'>{item.Answers}</p>
                              </div>
                            </div>
                          </div>
                        )

                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Faqs
