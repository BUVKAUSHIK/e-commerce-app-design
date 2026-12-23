import { OpenAIPageViews } from "@/components/openai-page-views"
import { openaiPixelId } from "@/lib/site-config"

// Loader from https://developers.openai.com/ads/measurement-pixel
// It queues calls made before the SDK has finished loading.
const loader = `
!function(w,d,s,u){
  if(w.oaiq)return;
  var q=function(){q.q.push(arguments)};
  q.q=[];w.oaiq=q;
  var j=d.createElement(s);j.async=true;j.src=u;
  var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f);
}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");
`

export function OpenAIPixel() {
  if (!openaiPixelId || process.env.NODE_ENV !== "production") {
    return null
  }

  return (
    <>
      <script
        id="openai-pixel"
        dangerouslySetInnerHTML={{
          __html: `${loader}oaiq("init",{pixelId:${JSON.stringify(openaiPixelId)}});`,
        }}
      />
      <OpenAIPageViews />
    </>
  )
}
