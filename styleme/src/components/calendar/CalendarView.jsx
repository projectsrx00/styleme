import React from "react";
import "./CalendarView.css";

const WEEK_DAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

const MAX_VISIBLE_OUTFITS = 2;

function toDateString(year, month, day) {
  const monthText = String(month + 1).padStart(2, "0");
  const dayText = String(day).padStart(2, "0");
  return `${year}-${monthText}-${dayText}`;
}

function getTodayString() {
  const today = new Date();
  return toDateString(today.getFullYear(), today.getMonth(), today.getDate());
}

function CalendarView({
  year,
  month,
  planning,
  outfits,
  selectedDate,
  onSelectDate,
  onPreviousMonth,
  onNextMonth,
  onToday,
}) {
  const monthTitle = new Date(year, month, 1).toLocaleDateString("fr-FR", {
    month: "long",
    year: "numeric",
  });

  const firstDayIndex = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayString = getTodayString();

  const cells = [];

  for (let i = 0; i < firstDayIndex; i++) {
    cells.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(day);
  }

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  function getOutfitsOfDay(dateString) {
    return planning
      .filter((item) => item.date === dateString)
      .map((item) => outfits.find((outfit) => outfit.id === item.outfitId))
      .filter(Boolean);
  }

  return (
    <div className="calendar-view">
      <div className="calendar-view-header">
        <h2 className="calendar-view-title">{monthTitle}</h2>

        <div className="calendar-view-nav">
          <button
            type="button"
            className="calendar-view-arrow"
            onClick={onPreviousMonth}
            aria-label="Mois précédent"
          >
            ‹
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-small"
            onClick={onToday}
          >
            Aujourd'hui
          </button>
          <button
            type="button"
            className="calendar-view-arrow"
            onClick={onNextMonth}
            aria-label="Mois suivant"
          >
            ›
          </button>
        </div>
      </div>

      <div className="calendar-view-weekdays">
        {WEEK_DAYS.map((weekDay) => (
          <span key={weekDay} className="calendar-view-weekday">
            {weekDay}
          </span>
        ))}
      </div>

      <div className="calendar-view-grid">
        {cells.map((day, index) => {
          if (day === null) {
            return (
              <div
                key={`empty-${index}`}
                className="calendar-view-cell calendar-view-cell-empty"
              ></div>
            );
          }

          const dateString = toDateString(year, month, day);
          const dayOutfits = getOutfitsOfDay(dateString);
          const hiddenCount = dayOutfits.length - MAX_VISIBLE_OUTFITS;

          let cellClass = "calendar-view-cell";
          if (dateString === todayString) {
            cellClass += " calendar-view-cell-today";
          }
          if (dateString === selectedDate) {
            cellClass += " calendar-view-cell-selected";
          }

          return (
            <button
              key={dateString}
              type="button"
              className={cellClass}
              onClick={() => onSelectDate(dateString)}
              aria-pressed={dateString === selectedDate}
              aria-label={`${day} ${monthTitle}, ${dayOutfits.length} tenue${
                dayOutfits.length > 1 ? "s" : ""
              } planifiée${dayOutfits.length > 1 ? "s" : ""}`}
            >
              <span className="calendar-view-day">{day}</span>

              <span className="calendar-view-outfits">
                {dayOutfits.slice(0, MAX_VISIBLE_OUTFITS).map((outfit, i) => (
                  <span key={`${outfit.id}-${i}`} className="calendar-view-chip">
                    {outfit.name}
                  </span>
                ))}
                {hiddenCount > 0 && (
                  <span className="calendar-view-more">+{hiddenCount}</span>
                )}
              </span>

              {dayOutfits.length > 0 && (
                <span className="calendar-view-dots" aria-hidden="true">
                  {dayOutfits.slice(0, 3).map((outfit, i) => (
                    <span
                      key={`${outfit.id}-dot-${i}`}
                      className="calendar-view-dot"
                    ></span>
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default CalendarView;