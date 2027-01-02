import{G as e}from"./BdO4wbhv.js";import{$n as t,D as n,E as r,On as i,Pt as a,Yt as o,Zn as s,_ as c,b as l,ct as u,et as d,k as f,mt as p,qt as m,tr as h,v as g,vn as _,xt as v,y,z as b}from"./DVRkMeDb.js";import{St as x,kt as S}from"./Yhp_l0ys.js";import{t as C,x as w}from"#entry";import{t as T}from"./DGLVZK9b.js";import{h as E,n as D}from"./Cfb0y038.js";import{t as O}from"./BKQKQR_o.js";import{n as k}from"./nFqdZXXV.js";import{r as A,t as j}from"./Btzn73TX.js";import{S as M,a as N,i as P,n as F,r as I,t as L}from"./WhTbAzNz.js";import{t as R}from"./CAuZYoIk.js";import{t as z}from"./CpZsBQGm.js";import{t as B}from"./sK-XEjNQ.js";var V=T(`lock`,[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]),H=T(`shield-check`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),U=f({__name:`DialogTrigger`,props:{asChild:{type:Boolean,required:!1},as:{type:null,required:!1,default:`button`}},setup(e){let t=e,n=M(),{forwardRef:r,currentElement:a}=A();return n.contentId||=k(void 0,`reka-dialog-content`),u(()=>{n.triggerElement.value=a.value}),(a,o)=>(p(),g(i(j),d(t,{ref:i(r),type:e.as===`button`?`button`:void 0,"aria-haspopup":`dialog`,"aria-expanded":i(n).open.value||!1,"aria-controls":i(n).open.value?i(n).contentId:void 0,"data-state":i(n).open.value?`open`:`closed`,onClick:i(n).onOpenToggle}),{default:m(()=>[v(a.$slots,`default`)]),_:3},16,[`type`,`aria-expanded`,`aria-controls`,`data-state`,`onClick`]))}}),ee=f({__name:`DialogTrigger`,props:{asChild:{type:Boolean},as:{}},setup(e){let n=e;return(e,r)=>(p(),g(i(U),t(b(n)),{default:m(()=>[v(e.$slots,`default`)]),_:3},16))}}),W={class:`max-h-[60vh] overflow-y-auto px-1 mt-4`},G=[`innerHTML`],K=f({__name:`Modal`,props:{htmlContent:{type:String,default:``},title:{type:String,default:``},description:{type:String,default:``}},setup(e,{expose:t}){let a=_(!1);return t({toggleModal:e=>{a.value=e===void 0?!a.value:e}}),(t,o)=>(p(),g(i(N),{open:a.value,"onUpdate:open":o[0]||=e=>a.value=e},{default:m(()=>[n(i(ee),{"as-child":``},{default:m(()=>[v(t.$slots,`button`)]),_:3}),n(i(P),null,{default:m(()=>[n(i(F),null,{default:m(()=>[n(i(L),null,{default:m(()=>[r(h(e.title),1)]),_:1}),n(i(I),null,{default:m(()=>[r(h(e.description),1)]),_:1})]),_:1}),c(`div`,W,[e.htmlContent?(p(),l(`div`,{key:0,innerHTML:e.htmlContent,class:`prose max-w-none`},null,8,G)):y(``,!0),v(t.$slots,`default`)])]),_:3})]),_:3},8,[`open`]))}}),q=`<section>
    <h2>1. Information I Collect</h2>
    <p>I collect information to provide and improve my services, communicate with you, and understand how my website is used. The types of information I collect include:</p>
    
    <h3>Personal Information You Voluntarily Provide</h3>
    <ul>
      <li><strong>Newsletter Subscription:</strong> I collect your email address. You may also provide your name.</li>
      <li><strong>Blog Comments:</strong> I collect your name, email address, comment content, and optionally your website URL.</li>
      <li><strong>Contact Forms/Direct Communication:</strong> I collect your name, email address, and message content.</li>
    </ul>

    <h3>Automatically Collected Information (Usage Data)</h3>
    <ul>
      <li>IP address</li>
      <li>Browser type and version</li>
      <li>Operating system</li>
      <li>Referring and exit pages</li>
      <li>Dates and times of access</li>
      <li>Time spent on pages</li>
      <li>Clickstream data</li>
    </ul>
  </section>

  <section>
    <h2>2. How I Use Your Information</h2>
    <ul>
      <li>To provide and maintain the website</li>
      <li>To send newsletter updates</li>
      <li>To enable blog commenting</li>
      <li>To respond to inquiries</li>
      <li>To improve the website and content</li>
      <li>To protect against fraud and enforce terms</li>
    </ul>
  </section>

  <section>
    <h2>3. Sharing Your Information</h2>
    <p>I do not sell, rent, or trade your personal information. I may share it only in the following cases:</p>
    <ul>
      <li><strong>With Service Providers:</strong> For website operation, email marketing, and analytics.</li>
      <li><strong>For Legal Reasons:</strong> To comply with law, protect rights, investigate wrongdoing, or ensure safety.</li>
      <li><strong>With Your Consent:</strong> Only for purposes you explicitly agree to.</li>
    </ul>
  </section>

  <section>
    <h2>4. Data Retention</h2>
    <p>I retain data only as long as needed for the purpose it was collected, or for legal/reporting reasons:</p>
    <ul>
      <li><strong>Newsletter:</strong> Retained until you unsubscribe.</li>
      <li><strong>Blog Comments:</strong> May be kept indefinitely unless removal is requested.</li>
      <li><strong>Contact Submissions:</strong> Retained for a reasonable response window.</li>
      <li><strong>Usage Data:</strong> Typically retained briefly for analytics.</li>
    </ul>
  </section>

  <section>
    <h2>5. Your Choices and Rights</h2>
    <p>Depending on applicable laws, you may have the right to:</p>
    <ul>
      <li>Access your personal information</li>
      <li>Request corrections</li>
      <li>Request deletion ("right to be forgotten")</li>
      <li>Unsubscribe from newsletters</li>
      <li>Object to certain data processing</li>
      <li>Withdraw consent at any time</li>
    </ul>
    <p>To exercise any of these rights, please contact me at the email listed below.</p>
  </section>

  <section>
    <h2>6. Cookies and Tracking Technologies</h2>
    <p>My website may use cookies and similar technologies:</p>
    <ul>
      <li><strong>Necessary Cookies:</strong> Enable core site functionality.</li>
      <li><strong>Analytics Cookies:</strong> Understand usage and performance (e.g., Google Analytics).</li>
    </ul>
    <p>You can manage cookie preferences through your browser settings. Disabling cookies may affect site functionality.</p>
  </section>

  <section>
    <h2>7. Links to Other Websites</h2>
    <p>This site may contain links to third-party websites. I am not responsible for their privacy practices or content. Always review their policies.</p>
  </section>

  <section>
    <h2>8. Security of Your Information</h2>
    <p>I use reasonable measures to protect your data but cannot guarantee absolute security. Transmission over the internet involves risk.</p>
  </section>

  <section>
    <h2>9. Children's Privacy</h2>
    <p>This site is not intended for children under 13. I do not knowingly collect data from them. If you believe a child has provided data, contact me for removal.</p>
  </section>

  <section>
    <h2>10. Changes to This Privacy Policy</h2>
    <p>I may update this Privacy Policy. Changes will be posted on this page with a revised "Last Updated" date. Review it periodically for updates.</p>
  </section>

  <section>
    <h2>11. Contact Me</h2>
    <p>If you have questions or concerns about this policy, reach out at:</p>
    <address>
      Guillermo Medel<br />
      <a href="mailto:GuillermoMedel@GuillermoMedel.com">GuillermoMedel@GuillermoMedel.com</a>
    </address>
  </section>`,J={class:`space-y-2`},Y={class:`space-y-2`},X={class:`flex items-center`},Z=[`id`,`aria-labelledby`],Q={class:`ml-2 text-sm`},$=[`id`,`for`],te=[`id`],ne={class:`border-t border-white/10 pt-4`},re={class:`flex flex-col items-center space-y-2 text-center`},ie={class:`flex space-x-2`},ae={class:`p-2 rounded-lg bg-primary-600/10`},oe={class:`p-2 rounded-lg bg-primary-600/10`},se=Object.assign(C(f({__name:`NewsletterHero`,props:{emailLabel:{},nameLabel:{},privacyLabel:{},privacyButton:{},buttonLabel:{}},emits:[`subscribed`],setup(t,{emit:u}){let{t:d}=w(),f=e(),g=[`relocatetosancarlos.com`,`vivirensancarlos.com`].includes(String(f.public.siteName).toLowerCase()),v=u,b=a(),C=_({email:``,name:``,consent:!1}),T=_(!1),k=_(null),{createItem:A}=B(),j=async()=>{if(!C.value.consent)k.value={type:`error`,text:d(`newsletter.consentRequired`)};else{T.value=!0,k.value=null;try{await A(`newsletterSubs`,{email:C.value.email,name:C.value.name,consent_given:!0,subscribed_at:new Date().toISOString(),...g?{preferred_language:String(f.public.siteLanguage).startsWith(`es`)?`es`:`en`}:{}}),k.value={type:`success`,text:d(`newsletter.subscribed`)},C.value={email:``,name:``,consent:!1},v(`subscribed`)}catch(e){console.error(`Subscription process failed:`,e),k.value={type:`error`,text:d(`newsletter.subscriptionFailed`)}}finally{T.value=!1}}};return(e,a)=>(p(),l(`div`,null,[n(i(E),null,{default:m(()=>[n(i(O),{class:`p-6 space-y-6`},{default:m(()=>[c(`form`,{onSubmit:S(j,[`prevent`]),class:`space-y-4`},[c(`div`,J,[n(i(R),{for:`${i(b)}-email`},{default:m(()=>[r(h(t.emailLabel),1)]),_:1},8,[`for`]),n(i(z),{id:`${i(b)}-email`,modelValue:i(C).email,"onUpdate:modelValue":a[0]||=e=>i(C).email=e,type:`email`,placeholder:``,required:``,class:`bg-background border-input focus:ring-2 focus:ring-primary-500`},null,8,[`id`,`modelValue`])]),c(`div`,Y,[n(i(R),{for:`${i(b)}-name`},{default:m(()=>[r(h(t.nameLabel),1)]),_:1},8,[`for`]),n(i(z),{id:`${i(b)}-name`,modelValue:i(C).name,"onUpdate:modelValue":a[1]||=e=>i(C).name=e,type:`text`,placeholder:``,class:`bg-background border-input focus:ring-2 focus:ring-primary-500`},null,8,[`id`,`modelValue`])]),c(`div`,X,[o(c(`input`,{id:`${i(b)}-consent`,"aria-labelledby":`${i(b)}-consent-label ${i(b)}-privacy`,"onUpdate:modelValue":a[2]||=e=>i(C).consent=e,type:`checkbox`,required:``,class:`w-4 h-4 rounded text-primary-600 bg-background border-input focus:ring-primary-500`},null,8,Z),[[x,i(C).consent]]),c(`div`,Q,[c(`label`,{id:`${i(b)}-consent-label`,for:`${i(b)}-consent`},h(t.privacyLabel),9,$),n(K,{title:`Privacy Policy`,description:`This Privacy Policy explains how information may be collected, used, and shared.`,htmlContent:i(q)},{button:m(()=>[c(`button`,{id:`${i(b)}-privacy`,type:`button`,class:`ml-1 cursor-pointer text-primary hover:underline`},h(t.privacyButton),9,te)]),_:1},8,[`htmlContent`])])]),n(i(D),{size:`lg`,class:`w-full`,disabled:i(T),"aria-busy":i(T),type:`submit`},{default:m(()=>[r(h(t.buttonLabel),1)]),_:1},8,[`disabled`,`aria-busy`])],32),i(k)?(p(),l(`div`,{key:0,role:`status`,class:s([`p-4 text-sm rounded-lg`,{"bg-green-900/50 text-green-300":i(k).type===`success`,"bg-red-900/50 text-red-300":i(k).type===`error`}])},h(i(k).text),3)):y(``,!0),c(`div`,ne,[c(`div`,re,[c(`div`,ie,[c(`div`,ae,[n(i(H),{class:`w-5 h-5 text-primary-400`})]),c(`div`,oe,[n(i(V),{class:`w-5 h-5 text-primary-400`})])])])])]),_:1})]),_:1})]))}}),[[`__scopeId`,`data-v-91941293`]]),{__name:`SectionsNewsletterHero`});export{se as t};