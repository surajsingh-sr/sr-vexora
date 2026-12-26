import Form from '../components/Form'
import {site} from '../data/site'
export default function Contact(){return <section className="narrow"><h1>Contact</h1>
<p><a href={`mailto:${site.email}`}>{site.email}</a><br/><a href={`tel:${site.phone}`}>{site.phone}</a><br/><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a></p>
<Form url="/api/contact" button="Send message" success="Message sent. I’ll reply soon." fields={[['name','Name'],['email','Email','email'],['subject','Subject'],['message','Message','textarea']]}/></section>}
