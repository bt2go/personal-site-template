/* eslint-disable react/jsx-props-no-spreading */
import Home from '@src/pages/components/home/Index';
import About from '@src/pages/components/about/Index';
import Stats from '@src/pages/components/stats/Index';
import Quote from '@src/pages/components/quote/Index';
import Experience from '@src/pages/components/experience/Index';
import Credentials from '@src/pages/components/credentials/Index';
import CustomHead from '@src/components/dom/CustomHead';

const seo = {
  title: 'Your Name - Portfolio',
  description: 'One or two sentences describing who you are and what you do. This is what shows in search results and link previews.',
  keywords: ['Your Name', 'Portfolio', 'Your Role', 'Your Industry', 'Your City'],
};

function Page() {
  return (
    <>
      <CustomHead {...seo} />
      <Home />
      <About />
      <Stats />
      <Quote />
      <Experience />
      <Credentials />
    </>
  );
}

export default Page;
