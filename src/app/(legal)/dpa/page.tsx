import { pageMetadata } from "@/lib/site-metadata";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata = pageMetadata({
  "title": "Data Processing Addendum · VidsLab",
  "description": "A summary of VidsLab's data processing terms for customers who send personal data through the API.",
  "path": "/dpa",
  "ogTitle": "VidsLab: Data Processing Addendum",
  "ogDescription": "A summary of VidsLab's data processing terms for customers who send personal data through the API.",
  "robots": "index, follow"
});

export default function DpaPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="lg-main">
        <article className="lg-doc">
          <h1 id="data-processing-addendum">Data Processing Addendum</h1>
          <p className="lg-updated">Updated: 8 December 2026</p>
          <p>
            {"This is a summary of how we handle personal data that you, as our customer, send through the VidsLab API. For most data (your account, your billing), we are the controller and the "}
            <a href="/privacy">Privacy Policy</a>
            {" applies. For personal data inside the content you send (for example a photo of a person in a request), you are the controller and we are your processor. A signed copy of this addendum is available on request at "}
            <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
            .
          </p>
          <h2 id="what-we-agree-to">What we agree to</h2>
          <ul>
            <li>
              <strong>Instructions.</strong>
              {" We process your content only to run your requests and provide the Service, and as you instruct us in the API. We tell you if an instruction breaks the law, as far as we know."}
            </li>
            <li>
              <strong>Confidentiality.</strong>
              {" People who can access the data are bound to keep it confidential."}
            </li>
            <li>
              <strong>Security.</strong>
              {" We keep the measures on the "}
              <a href="/security">Security</a>
              {" page in place."}
            </li>
            <li>
              <strong>Sub-processors.</strong>
              {" You allow us to use the companies on the "}
              <a href="/subprocessors">Sub-processors</a>
              {" page. We bind them to data protection terms no weaker than these. We give notice of a new sub-processor before it starts, and you can object on reasonable grounds."}
            </li>
            <li>
              <strong>Assistance.</strong>
              {" We help you answer data subject requests and meet your duties on security, breach notice and impact assessments, within reason."}
            </li>
            <li>
              <strong>Breach.</strong>
              {" We tell you without undue delay after we learn that personal data in your content was breached."}
            </li>
            <li>
              <strong>Transfers.</strong>
              {" Where personal data leaves the EEA, UK or Switzerland, we use standard contractual clauses or another lawful transfer tool."}
            </li>
            <li>
              <strong>Deletion.</strong>
              {" On your request or when your account ends, we delete your content as set out in the "}
              <a href="/privacy">Privacy Policy</a>
              , unless the law requires us to keep it.
            </li>
            <li>
              <strong>Audits.</strong>
              {" We answer reasonable security questionnaires and, once a year, a reasonable audit request by email."}
            </li>
          </ul>
          <h2 id="your-part">Your part</h2>
          <p>
            You make sure you have a lawful basis and the permissions to send the personal data in your content, and you do not send special categories of data or data about children unless you are allowed to and have told us.
          </p>
          <h2 id="details-of-the-processing">Details of the processing</h2>
          <div className="lg-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Detail</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Subject matter</td>
                  <td>Running image, video and audio generation requests</td>
                </tr>
                <tr>
                  <td>Duration</td>
                  <td>While your account is open, plus the retention periods in the Privacy Policy</td>
                </tr>
                <tr>
                  <td>Data</td>
                  <td>Prompts, settings, files and links you send, and the results</td>
                </tr>
                <tr>
                  <td>People</td>
                  <td>Whoever appears in or is named in your content</td>
                </tr>
                <tr>
                  <td>Contact</td>
                  <td>
                    <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
