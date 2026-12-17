<script>
	import Code from '$lib/components/Code.svelte'
	import Heading from '$lib/components/Heading.svelte'
  import SEO from '$lib/components/SEO.svelte'
  import Badge from '$lib/components/media_kit/Badge.svelte'
  import SocialImageGrid from '$lib/components/media_kit/SocialImageGrid.svelte'

  const badgeEmbedCode = `<a href="https://carbontxt.org/check/greenweb.org" target="_blank">
	<img src="/img/carbontxt-badge.png"
         alt="Digital sustainability matters: Discover our data and policy."
         width="200" height="95" />
</a>`;
</script>
<SEO title="Media kit" />
<section class="container mx-auto pt-6 md:pt-8 px-2 sm:px-4 border-b-2 last:border-0 border-neutral-200">
	<div class="w-100 mb-[5rem] pt-[2.5rem] prose">
		<Heading level={1}>Carbon.txt media kit</Heading>

    <p>The carbon.txt media kit allows you to publicly signal your commitment to digital sustainability and transparency, and to make the sustainability data in your carbon.txt file visible: on your own site, on social media, and elsewhere.</p>

    <p>If you don’t yet have a carbon.txt file, see our <a href="/quickstart">getting started guide</a> or use our <a href="/tools/builder">builder tool</a> to make one!</p>
    <Heading level={3}>Contents</Heading>
    <ul>
      <li>
        <a href="#website">How to use the kit on your website</a>
      </li>
      <li>
        <a href="#socials">How to use the kit on social media</a>
      </li>
    </ul>

    <Heading level={2}><span id="website">How to use the kit on your website</span></Heading>

    <p>To link to your carbon.txt disclosures from your own website, we recommend using the carbon.txt badge: </p>

    <Badge />

    <p>This image is designed to work alongside <a href="https://www.thegreenwebfoundation.org/news/rebranded-green-web-badges/" target="_blank">our existing Green Web Foundation badges</a> for users of verified green hosting providers.</p>

    <p>To use it, follow the following steps!</p>

    <Heading level={3}>Step 1. Download the badge</Heading>
    <p>Download the badge image (you can click on the badge and choose “Save Image As”). </p>

    <Badge />

    <Heading level={3}>Step 2. Upload the badge to your own site</Heading>

    <p>Upload the badge image from your own computer to your website, in whatever way you normally upload images (this depends on your own setup, but it could be via an administration interface, such as WordPress or wagtail, checking it into a git repository, or using an FTP client program).</p>

    <p>Take a note of the web address (URL) of the image once it’s uploaded!</p>

    <Heading level={3}>Step 3. Upload the badge to your own site</Heading>


    <p>Include the badge in the HTML of your site. You can put this wherever you like, but it often works well in the site footer or a sidebar - you likely have a template for these sections which is included on every page.</p>


    <p>You should include the badge and make it a  link to our carbon.txt checker page for your site, for instance, for the site <strong>greenweb.org</strong>, we would link to: </p>

    <p class="font-mono text-center">https://carbontxt.org/check/<strong>greenweb.org</strong></p>

    <p>Replace <strong>greenweb.org</strong> in this address with your own domain to get the checker page for your site.</p>


    <p>If you need to include HTML code in a template to do this, it should look something like the following, <strong>replacing the domain of your site, and the address of the image file, with the correct values for your site</strong>:</p>

    <Code lang="html" code={badgeEmbedCode} />

    <p>Once that’s done, save your work, and you should see the badge on your site!</p>

    <Heading level={2}><span id="socials">How to use the kit on social media</span></Heading>

    <p>For Social Media, we provide a selection of sharable images, there are two variations in messaging: “Digital sustainability matters” and “We care about digital sustainability”, and three visual variants: a dark, light and gradient version:</p>

    <SocialImageGrid />

    <p>
      You may use these on social media to announce your adoption of carbon.txt, signal your commitment to a more sustainable web, and to share your carbon.txt disclosures with your network.
    </p>

    <Heading level={3}>Step 1. Choose and download an image</Heading>

    <p>Choose and download the sharable image you want to use (you can click on the badge and choose “Save Image As”):</p>


    <SocialImageGrid />

    <Heading level={3}>Step 2. Write your post</Heading>


    <p>Upload the image to the social media platform you’re posting to, and add your text.
Key things to mention are carbon.txt itself, and your own reasons for using it. </p>

    <p>We suggest something like the following!</p>

    <blockquote>“We’re proud to have adopted carbon.txt to share our sustainability data and policy. The first step towards a fossil-free internet is transparency about our emissions and our plans to reduce them.”</blockquote>

    <Heading level={3}>Step 3. Add a link to your carbon.txt results page</Heading>

    <p>Please also link to the carbon.txt results page for your site (If you're posting on LinkedIn, it's better to do this in a comment underneath your post, rather than on the post itself). Use the following URL, replacing <strong>greenweb.org</strong> with your own domain:</p>

    <p class="font-mono text-center">https://carbontxt.org/check/<strong>greenweb.org</strong></p>


    <p>You may also wish to consider tagging <a href="https://nl.linkedin.com/company/green-web-foundation" target="_blank">Green Web Foundation</a>.</p>

	</div>
</section>
