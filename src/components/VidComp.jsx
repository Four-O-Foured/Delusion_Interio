
const VidComp = (props) => {
  const { opacity } = props;
  return (
    <div className={`h-full w-full object-cover`} style={{ opacity: opacity / 100 }}>
        <video autoPlay loop muted className='w-full h-full object-cover' src="https://video.wixstatic.com/video/11062b_3e1615233fac41c6a18bc372193b093a/720p/mp4/file.mp4"></video>
    </div>
  )
}

export default VidComp