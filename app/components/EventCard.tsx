import  Link  from "next/link"
import  Image  from "next/image"

interface Props{
    title : string,
    image: string,
    slug: string,
    location : string,
    date: string,
    time: string
}

const EventCard = ({title, image, slug, location, date, time} : Props) => {
  return (
    <Link href={`/events`} className="event-card flex flex-col gap-3">
        <Image  className="event-image poster h-[300px] w-full rounded-lg object-cover" src={image} alt={title} height={300} width={410} />
        <div className="flex flex-row gap-3">
            <Image src='/icons/pin.svg' alt="location" height={14} width={14}/>
            <p>{location}</p>
        </div>
        <p className="title text-[20px] font-semibold line-clamp-1">{title}</p>
        <div className="text-light-200 flex flex-row flex-wrap items-center gap-4">
            <div className="flex flex-row gap-2">
                <Image src='/icons/calendar.svg' alt="location" height={14} width={14}/>
                <p>{date}</p>
            </div>
            <div className="flex flex-row gap-2 grow">
                <Image src='/icons/clock.svg' alt="location" height={14} width={14}/>
                <p>{time}</p>
            </div>
        </div>
    </Link>
  )
}

export default EventCard