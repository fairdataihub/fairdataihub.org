import dayjs from 'dayjs';

interface EventDateItemProps {
  startDateTime: string;
  endDateTime: string;
  short?: boolean;
}

const EventDates: React.FC<EventDateItemProps> = ({
  startDateTime,
  endDateTime,
  short = false,
}) => {
  const start = dayjs(startDateTime);
  const end = dayjs(endDateTime);
  const isSameDay = start.isSame(end, `day`);
  const isTimeProvided = start.format(`hh:mm a`) !== `12:00 am`;
  const showTime = isTimeProvided && !short;

  const displayFormat = showTime ? `MMMM D, YYYY - hh:mm a` : `MMMM D, YYYY`;
  const machineFormat = showTime ? `YYYY-MM-DDTHH:mm` : `YYYY-MM-DD`;

  return (
    <span className="block font-medium text-white">
      <time dateTime={start.format(machineFormat)}>
        {start.format(displayFormat)}
      </time>

      {!isSameDay && (
        <>
          {` to `}

          <time dateTime={end.format(machineFormat)}>
            {end.format(displayFormat)}
          </time>
        </>
      )}

      {isSameDay && !short && (
        <>
          {` to `}

          <time dateTime={end.format(`YYYY-MM-DDTHH:mm`)}>
            {end.format(`hh:mm a`)}
          </time>
        </>
      )}
    </span>
  );
};

export default EventDates;
