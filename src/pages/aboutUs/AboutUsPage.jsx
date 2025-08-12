import usePageMeta from '../../hooks/usePageMeta';
import Timeline from '../../components/Timeline';

const AboutUsPage = () => {
  usePageMeta('About Us', '/about-favicon.png');

  return (
    <>
      <Timeline />
    </>
  );
};
export default AboutUsPage;