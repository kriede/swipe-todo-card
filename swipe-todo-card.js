var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn5, res) => function __init() {
  return fn5 && (res = (0, fn5[__getOwnPropNames(fn5)[0]])(fn5 = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i10 = decorators.length - 1, decorator; i10 >= 0; i10--)
    if (decorator = decorators[i10])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};

// src/ha-runtime.ts
var waitFor, builtInTodoCardReady, dialogLoads, loadBuiltInDialog;
var init_ha_runtime = __esm({
  "src/ha-runtime.ts"() {
    waitFor = (probe, timeoutMs) => new Promise((resolve, reject) => {
      const started = Date.now();
      const check = () => {
        const value = probe();
        if (value !== void 0) resolve(value);
        else if (Date.now() - started > timeoutMs)
          reject(new Error("swipe-todo-card: Home Assistant card helpers did not load"));
        else setTimeout(check, 50);
      };
      check();
    });
    builtInTodoCardReady = (async () => {
      if (customElements.get("hui-todo-list-card")) return;
      const loadCardHelpers = await waitFor(() => window.loadCardHelpers, 15e3);
      const helpers = await loadCardHelpers();
      helpers.createCardElement({ type: "todo-list", entity: "todo.swipe_todo_card" });
      await customElements.whenDefined("hui-todo-list-card");
    })();
    builtInTodoCardReady.catch((err) => console.error(err));
    dialogLoads = /* @__PURE__ */ new Map();
    loadBuiltInDialog = (dialogTag, trigger) => {
      if (customElements.get(dialogTag)) return Promise.resolve();
      let loading = dialogLoads.get(dialogTag);
      if (!loading) {
        loading = (async () => {
          await builtInTodoCardReady;
          const probe = document.createElement("hui-todo-list-card");
          probe.style.display = "none";
          const imported = new Promise((resolve, reject) => {
            probe.addEventListener("show-dialog", (ev) => {
              const detail = ev.detail;
              if (detail?.dialogTag !== dialogTag) return;
              ev.stopPropagation();
              Promise.resolve(detail.dialogImport?.()).then(() => resolve(), reject);
            });
            (document.querySelector("home-assistant") ?? document.body).appendChild(
              probe
            );
            try {
              trigger(probe);
            } catch (err) {
              reject(err);
            } finally {
              probe.remove();
            }
          });
          await imported;
          await customElements.whenDefined(dialogTag);
        })();
        loading.catch(() => dialogLoads.delete(dialogTag));
        dialogLoads.set(dialogTag, loading);
      }
      return loading;
    };
  }
});

// ../frontend/node_modules/.pnpm/@mdi+js@7.4.47/node_modules/@mdi/js/mdi.js
var mdiCheck, mdiCheckboxBlankOutline, mdiChevronDown, mdiClock, mdiCommentProcessingOutline, mdiContentDuplicate, mdiDelete, mdiDeleteSweep, mdiDotsVertical, mdiDragHorizontalVariant, mdiGestureTap, mdiInformationOutline, mdiPlus, mdiSort;
var init_mdi = __esm({
  "../frontend/node_modules/.pnpm/@mdi+js@7.4.47/node_modules/@mdi/js/mdi.js"() {
    mdiCheck = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";
    mdiCheckboxBlankOutline = "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z";
    mdiChevronDown = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";
    mdiClock = "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M16.2,16.2L11,13V7H12.5V12.2L17,14.9L16.2,16.2Z";
    mdiCommentProcessingOutline = "M9,22A1,1 0 0,1 8,21V18H4A2,2 0 0,1 2,16V4C2,2.89 2.9,2 4,2H20A2,2 0 0,1 22,4V16A2,2 0 0,1 20,18H13.9L10.2,21.71C10,21.9 9.75,22 9.5,22V22H9M10,16V19.08L13.08,16H20V4H4V16H10M17,11H15V9H17V11M13,11H11V9H13V11M9,11H7V9H9V11Z";
    mdiContentDuplicate = "M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z";
    mdiDelete = "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";
    mdiDeleteSweep = "M15,16H19V18H15V16M15,8H22V10H15V8M15,12H21V14H15V12M3,18A2,2 0 0,0 5,20H11A2,2 0 0,0 13,18V8H3V18M14,5H11L10,4H6L5,5H2V7H14V5Z";
    mdiDotsVertical = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";
    mdiDragHorizontalVariant = "M21 11H3V9H21V11M21 13H3V15H21V13Z";
    mdiGestureTap = "M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M11,5A4,4 0 0,1 15,9C15,10.5 14.2,11.77 13,12.46V11.24C13.61,10.69 14,9.89 14,9A3,3 0 0,0 11,6A3,3 0 0,0 8,9C8,9.89 8.39,10.69 9,11.24V12.46C7.8,11.77 7,10.5 7,9A4,4 0 0,1 11,5Z";
    mdiInformationOutline = "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";
    mdiPlus = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";
    mdiSort = "M18 21L14 17H17V7H14L18 3L22 7H19V17H22M2 19V17H12V19M2 13V11H9V13M2 7V5H6V7H2Z";
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constants.js
var daysInYear, maxTime, minTime, secondsInHour, secondsInDay, secondsInWeek, secondsInYear, secondsInMonth, secondsInQuarter, constructFromSymbol;
var init_constants = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constants.js"() {
    daysInYear = 365.2425;
    maxTime = Math.pow(10, 8) * 24 * 60 * 60 * 1e3;
    minTime = -maxTime;
    secondsInHour = 3600;
    secondsInDay = secondsInHour * 24;
    secondsInWeek = secondsInDay * 7;
    secondsInYear = secondsInDay * daysInYear;
    secondsInMonth = secondsInYear / 12;
    secondsInQuarter = secondsInMonth * 3;
    constructFromSymbol = Symbol.for("constructDateFrom");
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constructFrom.js
function constructFrom(date, value) {
  if (typeof date === "function") return date(value);
  if (date && typeof date === "object" && constructFromSymbol in date)
    return date[constructFromSymbol](value);
  if (date instanceof Date) return new date.constructor(value);
  return new Date(value);
}
var init_constructFrom = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constructFrom.js"() {
    init_constants();
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/toDate.js
function toDate(argument, context) {
  return constructFrom(context || argument, argument);
}
var init_toDate = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/toDate.js"() {
    init_constructFrom();
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addDays.js
function addDays(date, amount, options) {
  const _date = toDate(date, options?.in);
  if (isNaN(amount)) return constructFrom(options?.in || date, NaN);
  if (!amount) return _date;
  _date.setDate(_date.getDate() + amount);
  return _date;
}
var init_addDays = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addDays.js"() {
    init_constructFrom();
    init_toDate();
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addMonths.js
function addMonths(date, amount, options) {
  const _date = toDate(date, options?.in);
  if (isNaN(amount)) return constructFrom(options?.in || date, NaN);
  if (!amount) {
    return _date;
  }
  const dayOfMonth = _date.getDate();
  const endOfDesiredMonth = constructFrom(options?.in || date, _date.getTime());
  endOfDesiredMonth.setMonth(_date.getMonth() + amount + 1, 0);
  const daysInMonth = endOfDesiredMonth.getDate();
  if (dayOfMonth >= daysInMonth) {
    return endOfDesiredMonth;
  } else {
    _date.setFullYear(
      endOfDesiredMonth.getFullYear(),
      endOfDesiredMonth.getMonth(),
      dayOfMonth
    );
    return _date;
  }
}
var init_addMonths = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addMonths.js"() {
    init_constructFrom();
    init_toDate();
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/add.js
var init_add = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/add.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSaturday.js
var init_isSaturday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSaturday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSunday.js
var init_isSunday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSunday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isWeekend.js
var init_isWeekend = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isWeekend.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addBusinessDays.js
var init_addBusinessDays = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addBusinessDays.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addMilliseconds.js
var init_addMilliseconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addMilliseconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addHours.js
var init_addHours = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addHours.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/defaultOptions.js
function getDefaultOptions() {
  return defaultOptions;
}
var defaultOptions;
var init_defaultOptions = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/defaultOptions.js"() {
    defaultOptions = {};
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfWeek.js
var init_startOfWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfWeek.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfISOWeek.js
var init_startOfISOWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfISOWeek.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISOWeekYear.js
var init_getISOWeekYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISOWeekYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/normalizeDates.js
function normalizeDates(context, ...dates) {
  const normalize = constructFrom.bind(
    null,
    context || dates.find((date) => typeof date === "object")
  );
  return dates.map(normalize);
}
var init_normalizeDates = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/normalizeDates.js"() {
    init_constructFrom();
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfDay.js
function startOfDay(date, options) {
  const _date = toDate(date, options?.in);
  _date.setHours(0, 0, 0, 0);
  return _date;
}
var init_startOfDay = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfDay.js"() {
    init_toDate();
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarDays.js
var init_differenceInCalendarDays = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarDays.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfISOWeekYear.js
var init_startOfISOWeekYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfISOWeekYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setISOWeekYear.js
var init_setISOWeekYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setISOWeekYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addISOWeekYears.js
var init_addISOWeekYears = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addISOWeekYears.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addMinutes.js
var init_addMinutes = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addMinutes.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addQuarters.js
var init_addQuarters = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addQuarters.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addSeconds.js
var init_addSeconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addSeconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addWeeks.js
function addWeeks(date, amount, options) {
  return addDays(date, amount * 7, options);
}
var init_addWeeks = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addWeeks.js"() {
    init_addDays();
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addYears.js
function addYears(date, amount, options) {
  return addMonths(date, amount * 12, options);
}
var init_addYears = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addYears.js"() {
    init_addMonths();
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/areIntervalsOverlapping.js
var init_areIntervalsOverlapping = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/areIntervalsOverlapping.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/max.js
var init_max = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/max.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/min.js
var init_min = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/min.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/clamp.js
var init_clamp = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/clamp.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/closestIndexTo.js
var init_closestIndexTo = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/closestIndexTo.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/closestTo.js
var init_closestTo = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/closestTo.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/compareAsc.js
var init_compareAsc = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/compareAsc.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/compareDesc.js
var init_compareDesc = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/compareDesc.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constructNow.js
var init_constructNow = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constructNow.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/daysToWeeks.js
var init_daysToWeeks = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/daysToWeeks.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameDay.js
function isSameDay(laterDate, earlierDate, options) {
  const [dateLeft_, dateRight_] = normalizeDates(
    options?.in,
    laterDate,
    earlierDate
  );
  return +startOfDay(dateLeft_) === +startOfDay(dateRight_);
}
var init_isSameDay = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameDay.js"() {
    init_normalizeDates();
    init_startOfDay();
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isDate.js
var init_isDate = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isDate.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isValid.js
var init_isValid = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isValid.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInBusinessDays.js
var init_differenceInBusinessDays = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInBusinessDays.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarISOWeekYears.js
var init_differenceInCalendarISOWeekYears = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarISOWeekYears.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarISOWeeks.js
var init_differenceInCalendarISOWeeks = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarISOWeeks.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarMonths.js
var init_differenceInCalendarMonths = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarMonths.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getQuarter.js
var init_getQuarter = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getQuarter.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarQuarters.js
var init_differenceInCalendarQuarters = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarQuarters.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarWeeks.js
var init_differenceInCalendarWeeks = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarWeeks.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarYears.js
var init_differenceInCalendarYears = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarYears.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInDays.js
var init_differenceInDays = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInDays.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInHours.js
var init_differenceInHours = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInHours.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subISOWeekYears.js
var init_subISOWeekYears = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subISOWeekYears.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInISOWeekYears.js
var init_differenceInISOWeekYears = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInISOWeekYears.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInMilliseconds.js
var init_differenceInMilliseconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInMilliseconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInMinutes.js
var init_differenceInMinutes = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInMinutes.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfDay.js
function endOfDay(date, options) {
  const _date = toDate(date, options?.in);
  _date.setHours(23, 59, 59, 999);
  return _date;
}
var init_endOfDay = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfDay.js"() {
    init_toDate();
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfMonth.js
function endOfMonth(date, options) {
  const _date = toDate(date, options?.in);
  const month = _date.getMonth();
  _date.setFullYear(_date.getFullYear(), month + 1, 0);
  _date.setHours(23, 59, 59, 999);
  return _date;
}
var init_endOfMonth = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfMonth.js"() {
    init_toDate();
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isLastDayOfMonth.js
var init_isLastDayOfMonth = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isLastDayOfMonth.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInMonths.js
var init_differenceInMonths = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInMonths.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInQuarters.js
var init_differenceInQuarters = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInQuarters.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInSeconds.js
var init_differenceInSeconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInSeconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInWeeks.js
var init_differenceInWeeks = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInWeeks.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInYears.js
var init_differenceInYears = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInYears.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachDayOfInterval.js
var init_eachDayOfInterval = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachDayOfInterval.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachHourOfInterval.js
var init_eachHourOfInterval = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachHourOfInterval.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachMinuteOfInterval.js
var init_eachMinuteOfInterval = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachMinuteOfInterval.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachMonthOfInterval.js
var init_eachMonthOfInterval = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachMonthOfInterval.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfQuarter.js
var init_startOfQuarter = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfQuarter.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachQuarterOfInterval.js
var init_eachQuarterOfInterval = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachQuarterOfInterval.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachWeekOfInterval.js
var init_eachWeekOfInterval = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachWeekOfInterval.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachWeekendOfInterval.js
var init_eachWeekendOfInterval = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachWeekendOfInterval.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfMonth.js
var init_startOfMonth = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfMonth.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachWeekendOfMonth.js
var init_eachWeekendOfMonth = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachWeekendOfMonth.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfYear.js
function endOfYear(date, options) {
  const _date = toDate(date, options?.in);
  const year = _date.getFullYear();
  _date.setFullYear(year + 1, 0, 0);
  _date.setHours(23, 59, 59, 999);
  return _date;
}
var init_endOfYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfYear.js"() {
    init_toDate();
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfYear.js
var init_startOfYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachWeekendOfYear.js
var init_eachWeekendOfYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachWeekendOfYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachYearOfInterval.js
var init_eachYearOfInterval = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachYearOfInterval.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfDecade.js
var init_endOfDecade = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfDecade.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfHour.js
var init_endOfHour = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfHour.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfWeek.js
function endOfWeek(date, options) {
  const defaultOptions2 = getDefaultOptions();
  const weekStartsOn = options?.weekStartsOn ?? options?.locale?.options?.weekStartsOn ?? defaultOptions2.weekStartsOn ?? defaultOptions2.locale?.options?.weekStartsOn ?? 0;
  const _date = toDate(date, options?.in);
  const day = _date.getDay();
  const diff = (day < weekStartsOn ? -7 : 0) + 6 - (day - weekStartsOn);
  _date.setDate(_date.getDate() + diff);
  _date.setHours(23, 59, 59, 999);
  return _date;
}
var init_endOfWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfWeek.js"() {
    init_defaultOptions();
    init_toDate();
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfISOWeek.js
var init_endOfISOWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfISOWeek.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfISOWeekYear.js
var init_endOfISOWeekYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfISOWeekYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfMinute.js
var init_endOfMinute = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfMinute.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfQuarter.js
var init_endOfQuarter = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfQuarter.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfSecond.js
var init_endOfSecond = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfSecond.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfToday.js
var init_endOfToday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfToday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfTomorrow.js
var init_endOfTomorrow = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfTomorrow.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfYesterday.js
var init_endOfYesterday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfYesterday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDayOfYear.js
var init_getDayOfYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDayOfYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISOWeek.js
var init_getISOWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISOWeek.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getWeekYear.js
var init_getWeekYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getWeekYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfWeekYear.js
var init_startOfWeekYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfWeekYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getWeek.js
var init_getWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getWeek.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/format.js
var init_format = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/format.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatDistance.js
var init_formatDistance = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatDistance.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatDistanceStrict.js
var init_formatDistanceStrict = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatDistanceStrict.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatDistanceToNow.js
var init_formatDistanceToNow = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatDistanceToNow.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatDistanceToNowStrict.js
var init_formatDistanceToNowStrict = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatDistanceToNowStrict.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatDuration.js
var init_formatDuration = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatDuration.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatISO.js
var init_formatISO = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatISO.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatISO9075.js
var init_formatISO9075 = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatISO9075.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatISODuration.js
var init_formatISODuration = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatISODuration.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatRFC3339.js
var init_formatRFC3339 = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatRFC3339.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatRFC7231.js
var init_formatRFC7231 = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatRFC7231.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatRelative.js
var init_formatRelative = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/formatRelative.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/fromUnixTime.js
var init_fromUnixTime = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/fromUnixTime.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDate.js
var init_getDate = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDate.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDay.js
var init_getDay = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDay.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDaysInMonth.js
var init_getDaysInMonth = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDaysInMonth.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isLeapYear.js
var init_isLeapYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isLeapYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDaysInYear.js
var init_getDaysInYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDaysInYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDecade.js
var init_getDecade = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDecade.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDefaultOptions.js
var init_getDefaultOptions = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDefaultOptions.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getHours.js
var init_getHours = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getHours.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISODay.js
var init_getISODay = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISODay.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISOWeeksInYear.js
var init_getISOWeeksInYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISOWeeksInYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getMilliseconds.js
var init_getMilliseconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getMilliseconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getMinutes.js
var init_getMinutes = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getMinutes.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getMonth.js
var init_getMonth = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getMonth.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getOverlappingDaysInIntervals.js
var init_getOverlappingDaysInIntervals = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getOverlappingDaysInIntervals.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getSeconds.js
var init_getSeconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getSeconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getTime.js
var init_getTime = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getTime.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getUnixTime.js
var init_getUnixTime = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getUnixTime.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getWeekOfMonth.js
var init_getWeekOfMonth = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getWeekOfMonth.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfMonth.js
var init_lastDayOfMonth = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfMonth.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getWeeksInMonth.js
var init_getWeeksInMonth = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getWeeksInMonth.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getYear.js
var init_getYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/hoursToMilliseconds.js
var init_hoursToMilliseconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/hoursToMilliseconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/hoursToMinutes.js
var init_hoursToMinutes = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/hoursToMinutes.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/hoursToSeconds.js
var init_hoursToSeconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/hoursToSeconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/interval.js
var init_interval = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/interval.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/intervalToDuration.js
var init_intervalToDuration = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/intervalToDuration.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/intlFormat.js
var init_intlFormat = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/intlFormat.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/intlFormatDistance.js
var init_intlFormatDistance = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/intlFormatDistance.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isAfter.js
var init_isAfter = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isAfter.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isBefore.js
var init_isBefore = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isBefore.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isEqual.js
var init_isEqual = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isEqual.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isExists.js
var init_isExists = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isExists.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isFirstDayOfMonth.js
var init_isFirstDayOfMonth = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isFirstDayOfMonth.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isFriday.js
var init_isFriday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isFriday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isFuture.js
var init_isFuture = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isFuture.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/transpose.js
var init_transpose = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/transpose.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setWeek.js
var init_setWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setWeek.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setISOWeek.js
var init_setISOWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setISOWeek.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setDay.js
var init_setDay = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setDay.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setISODay.js
var init_setISODay = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setISODay.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse.js
var init_parse = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isMatch.js
var init_isMatch = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isMatch.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isMonday.js
var init_isMonday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isMonday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isPast.js
var init_isPast = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isPast.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfHour.js
var init_startOfHour = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfHour.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameHour.js
var init_isSameHour = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameHour.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameWeek.js
var init_isSameWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameWeek.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameISOWeek.js
var init_isSameISOWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameISOWeek.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameISOWeekYear.js
var init_isSameISOWeekYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameISOWeekYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfMinute.js
var init_startOfMinute = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfMinute.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameMinute.js
var init_isSameMinute = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameMinute.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameMonth.js
var init_isSameMonth = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameMonth.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameQuarter.js
var init_isSameQuarter = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameQuarter.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfSecond.js
var init_startOfSecond = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfSecond.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameSecond.js
var init_isSameSecond = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameSecond.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameYear.js
var init_isSameYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisHour.js
var init_isThisHour = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisHour.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisISOWeek.js
var init_isThisISOWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisISOWeek.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisMinute.js
var init_isThisMinute = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisMinute.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisMonth.js
var init_isThisMonth = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisMonth.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisQuarter.js
var init_isThisQuarter = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisQuarter.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisSecond.js
var init_isThisSecond = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisSecond.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisWeek.js
var init_isThisWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisWeek.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisYear.js
var init_isThisYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThisYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThursday.js
var init_isThursday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isThursday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isToday.js
var init_isToday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isToday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isTomorrow.js
var init_isTomorrow = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isTomorrow.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isTuesday.js
var init_isTuesday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isTuesday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isWednesday.js
var init_isWednesday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isWednesday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isWithinInterval.js
var init_isWithinInterval = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isWithinInterval.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subDays.js
var init_subDays = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subDays.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isYesterday.js
var init_isYesterday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isYesterday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfDecade.js
var init_lastDayOfDecade = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfDecade.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfWeek.js
var init_lastDayOfWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfWeek.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfISOWeek.js
var init_lastDayOfISOWeek = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfISOWeek.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfISOWeekYear.js
var init_lastDayOfISOWeekYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfISOWeekYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfQuarter.js
var init_lastDayOfQuarter = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfQuarter.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfYear.js
var init_lastDayOfYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lastDayOfYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lightFormat.js
var init_lightFormat = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/lightFormat.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/milliseconds.js
var init_milliseconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/milliseconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/millisecondsToHours.js
var init_millisecondsToHours = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/millisecondsToHours.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/millisecondsToMinutes.js
var init_millisecondsToMinutes = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/millisecondsToMinutes.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/millisecondsToSeconds.js
var init_millisecondsToSeconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/millisecondsToSeconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/minutesToHours.js
var init_minutesToHours = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/minutesToHours.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/minutesToMilliseconds.js
var init_minutesToMilliseconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/minutesToMilliseconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/minutesToSeconds.js
var init_minutesToSeconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/minutesToSeconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/monthsToQuarters.js
var init_monthsToQuarters = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/monthsToQuarters.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/monthsToYears.js
var init_monthsToYears = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/monthsToYears.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextDay.js
var init_nextDay = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextDay.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextFriday.js
var init_nextFriday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextFriday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextMonday.js
var init_nextMonday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextMonday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextSaturday.js
var init_nextSaturday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextSaturday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextSunday.js
var init_nextSunday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextSunday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextThursday.js
var init_nextThursday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextThursday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextTuesday.js
var init_nextTuesday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextTuesday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextWednesday.js
var init_nextWednesday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/nextWednesday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parseISO.js
var init_parseISO = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parseISO.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parseJSON.js
var init_parseJSON = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parseJSON.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousDay.js
var init_previousDay = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousDay.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousFriday.js
var init_previousFriday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousFriday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousMonday.js
var init_previousMonday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousMonday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousSaturday.js
var init_previousSaturday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousSaturday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousSunday.js
var init_previousSunday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousSunday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousThursday.js
var init_previousThursday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousThursday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousTuesday.js
var init_previousTuesday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousTuesday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousWednesday.js
var init_previousWednesday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/previousWednesday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/quartersToMonths.js
var init_quartersToMonths = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/quartersToMonths.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/quartersToYears.js
var init_quartersToYears = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/quartersToYears.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/roundToNearestHours.js
var init_roundToNearestHours = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/roundToNearestHours.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/roundToNearestMinutes.js
var init_roundToNearestMinutes = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/roundToNearestMinutes.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/secondsToHours.js
var init_secondsToHours = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/secondsToHours.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/secondsToMilliseconds.js
var init_secondsToMilliseconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/secondsToMilliseconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/secondsToMinutes.js
var init_secondsToMinutes = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/secondsToMinutes.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setMonth.js
var init_setMonth = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setMonth.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/set.js
var init_set = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/set.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setDate.js
var init_setDate = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setDate.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setDayOfYear.js
var init_setDayOfYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setDayOfYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setDefaultOptions.js
var init_setDefaultOptions = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setDefaultOptions.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setHours.js
var init_setHours = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setHours.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setMilliseconds.js
var init_setMilliseconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setMilliseconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setMinutes.js
var init_setMinutes = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setMinutes.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setQuarter.js
var init_setQuarter = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setQuarter.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setSeconds.js
var init_setSeconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setSeconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setWeekYear.js
var init_setWeekYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setWeekYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setYear.js
var init_setYear = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setYear.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfDecade.js
var init_startOfDecade = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfDecade.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfToday.js
var init_startOfToday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfToday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfTomorrow.js
var init_startOfTomorrow = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfTomorrow.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfYesterday.js
var init_startOfYesterday = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfYesterday.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subMonths.js
var init_subMonths = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subMonths.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/sub.js
var init_sub = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/sub.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subBusinessDays.js
var init_subBusinessDays = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subBusinessDays.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subHours.js
var init_subHours = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subHours.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subMilliseconds.js
var init_subMilliseconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subMilliseconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subMinutes.js
var init_subMinutes = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subMinutes.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subQuarters.js
var init_subQuarters = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subQuarters.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subSeconds.js
var init_subSeconds = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subSeconds.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subWeeks.js
var init_subWeeks = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subWeeks.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subYears.js
var init_subYears = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subYears.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/weeksToDays.js
var init_weeksToDays = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/weeksToDays.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/yearsToDays.js
var init_yearsToDays = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/yearsToDays.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/yearsToMonths.js
var init_yearsToMonths = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/yearsToMonths.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/yearsToQuarters.js
var init_yearsToQuarters = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/yearsToQuarters.js"() {
  }
});

// ../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/index.js
var init_date_fns = __esm({
  "../frontend/node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/index.js"() {
    init_add();
    init_addBusinessDays();
    init_addDays();
    init_addHours();
    init_addISOWeekYears();
    init_addMilliseconds();
    init_addMinutes();
    init_addMonths();
    init_addQuarters();
    init_addSeconds();
    init_addWeeks();
    init_addYears();
    init_areIntervalsOverlapping();
    init_clamp();
    init_closestIndexTo();
    init_closestTo();
    init_compareAsc();
    init_compareDesc();
    init_constructFrom();
    init_constructNow();
    init_daysToWeeks();
    init_differenceInBusinessDays();
    init_differenceInCalendarDays();
    init_differenceInCalendarISOWeekYears();
    init_differenceInCalendarISOWeeks();
    init_differenceInCalendarMonths();
    init_differenceInCalendarQuarters();
    init_differenceInCalendarWeeks();
    init_differenceInCalendarYears();
    init_differenceInDays();
    init_differenceInHours();
    init_differenceInISOWeekYears();
    init_differenceInMilliseconds();
    init_differenceInMinutes();
    init_differenceInMonths();
    init_differenceInQuarters();
    init_differenceInSeconds();
    init_differenceInWeeks();
    init_differenceInYears();
    init_eachDayOfInterval();
    init_eachHourOfInterval();
    init_eachMinuteOfInterval();
    init_eachMonthOfInterval();
    init_eachQuarterOfInterval();
    init_eachWeekOfInterval();
    init_eachWeekendOfInterval();
    init_eachWeekendOfMonth();
    init_eachWeekendOfYear();
    init_eachYearOfInterval();
    init_endOfDay();
    init_endOfDecade();
    init_endOfHour();
    init_endOfISOWeek();
    init_endOfISOWeekYear();
    init_endOfMinute();
    init_endOfMonth();
    init_endOfQuarter();
    init_endOfSecond();
    init_endOfToday();
    init_endOfTomorrow();
    init_endOfWeek();
    init_endOfYear();
    init_endOfYesterday();
    init_format();
    init_formatDistance();
    init_formatDistanceStrict();
    init_formatDistanceToNow();
    init_formatDistanceToNowStrict();
    init_formatDuration();
    init_formatISO();
    init_formatISO9075();
    init_formatISODuration();
    init_formatRFC3339();
    init_formatRFC7231();
    init_formatRelative();
    init_fromUnixTime();
    init_getDate();
    init_getDay();
    init_getDayOfYear();
    init_getDaysInMonth();
    init_getDaysInYear();
    init_getDecade();
    init_getDefaultOptions();
    init_getHours();
    init_getISODay();
    init_getISOWeek();
    init_getISOWeekYear();
    init_getISOWeeksInYear();
    init_getMilliseconds();
    init_getMinutes();
    init_getMonth();
    init_getOverlappingDaysInIntervals();
    init_getQuarter();
    init_getSeconds();
    init_getTime();
    init_getUnixTime();
    init_getWeek();
    init_getWeekOfMonth();
    init_getWeekYear();
    init_getWeeksInMonth();
    init_getYear();
    init_hoursToMilliseconds();
    init_hoursToMinutes();
    init_hoursToSeconds();
    init_interval();
    init_intervalToDuration();
    init_intlFormat();
    init_intlFormatDistance();
    init_isAfter();
    init_isBefore();
    init_isDate();
    init_isEqual();
    init_isExists();
    init_isFirstDayOfMonth();
    init_isFriday();
    init_isFuture();
    init_isLastDayOfMonth();
    init_isLeapYear();
    init_isMatch();
    init_isMonday();
    init_isPast();
    init_isSameDay();
    init_isSameHour();
    init_isSameISOWeek();
    init_isSameISOWeekYear();
    init_isSameMinute();
    init_isSameMonth();
    init_isSameQuarter();
    init_isSameSecond();
    init_isSameWeek();
    init_isSameYear();
    init_isSaturday();
    init_isSunday();
    init_isThisHour();
    init_isThisISOWeek();
    init_isThisMinute();
    init_isThisMonth();
    init_isThisQuarter();
    init_isThisSecond();
    init_isThisWeek();
    init_isThisYear();
    init_isThursday();
    init_isToday();
    init_isTomorrow();
    init_isTuesday();
    init_isValid();
    init_isWednesday();
    init_isWeekend();
    init_isWithinInterval();
    init_isYesterday();
    init_lastDayOfDecade();
    init_lastDayOfISOWeek();
    init_lastDayOfISOWeekYear();
    init_lastDayOfMonth();
    init_lastDayOfQuarter();
    init_lastDayOfWeek();
    init_lastDayOfYear();
    init_lightFormat();
    init_max();
    init_milliseconds();
    init_millisecondsToHours();
    init_millisecondsToMinutes();
    init_millisecondsToSeconds();
    init_min();
    init_minutesToHours();
    init_minutesToMilliseconds();
    init_minutesToSeconds();
    init_monthsToQuarters();
    init_monthsToYears();
    init_nextDay();
    init_nextFriday();
    init_nextMonday();
    init_nextSaturday();
    init_nextSunday();
    init_nextThursday();
    init_nextTuesday();
    init_nextWednesday();
    init_parse();
    init_parseISO();
    init_parseJSON();
    init_previousDay();
    init_previousFriday();
    init_previousMonday();
    init_previousSaturday();
    init_previousSunday();
    init_previousThursday();
    init_previousTuesday();
    init_previousWednesday();
    init_quartersToMonths();
    init_quartersToYears();
    init_roundToNearestHours();
    init_roundToNearestMinutes();
    init_secondsToHours();
    init_secondsToMilliseconds();
    init_secondsToMinutes();
    init_set();
    init_setDate();
    init_setDay();
    init_setDayOfYear();
    init_setDefaultOptions();
    init_setHours();
    init_setISODay();
    init_setISOWeek();
    init_setISOWeekYear();
    init_setMilliseconds();
    init_setMinutes();
    init_setMonth();
    init_setQuarter();
    init_setSeconds();
    init_setWeek();
    init_setWeekYear();
    init_setYear();
    init_startOfDay();
    init_startOfDecade();
    init_startOfHour();
    init_startOfISOWeek();
    init_startOfISOWeekYear();
    init_startOfMinute();
    init_startOfMonth();
    init_startOfQuarter();
    init_startOfSecond();
    init_startOfToday();
    init_startOfTomorrow();
    init_startOfWeek();
    init_startOfWeekYear();
    init_startOfYear();
    init_startOfYesterday();
    init_sub();
    init_subBusinessDays();
    init_subDays();
    init_subHours();
    init_subISOWeekYears();
    init_subMilliseconds();
    init_subMinutes();
    init_subMonths();
    init_subQuarters();
    init_subSeconds();
    init_subWeeks();
    init_subYears();
    init_toDate();
    init_transpose();
    init_weeksToDays();
    init_yearsToDays();
    init_yearsToMonths();
    init_yearsToQuarters();
  }
});

// ../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/lit-html.js
function V(t8, i10) {
  if (!u(t8) || !t8.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e ? e.createHTML(i10) : i10;
}
function M(t8, i10, s9 = t8, e14) {
  if (i10 === E) return i10;
  let h7 = void 0 !== e14 ? s9._$Co?.[e14] : s9._$Cl;
  const o10 = a(i10) ? void 0 : i10._$litDirective$;
  return h7?.constructor !== o10 && (h7?._$AO?.(false), void 0 === o10 ? h7 = void 0 : (h7 = new o10(t8), h7._$AT(t8, s9, e14)), void 0 !== e14 ? (s9._$Co ??= [])[e14] = h7 : s9._$Cl = h7), void 0 !== h7 && (i10 = M(t8, h7._$AS(t8, i10.values), h7, e14)), i10;
}
var t, i, s, e, h, o, n, r, l, c, a, u, d, f, v, _, m, p, g, $, y, x, b, w, T, E, A, C, P, N, S, R, k, H, I, L, z, Z, j, B, D;
var init_lit_html = __esm({
  "../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/lit-html.js"() {
    t = globalThis;
    i = (t8) => t8;
    s = t.trustedTypes;
    e = s ? s.createPolicy("lit-html", { createHTML: (t8) => t8 }) : void 0;
    h = "$lit$";
    o = `lit$${Math.random().toFixed(9).slice(2)}$`;
    n = "?" + o;
    r = `<${n}>`;
    l = document;
    c = () => l.createComment("");
    a = (t8) => null === t8 || "object" != typeof t8 && "function" != typeof t8;
    u = Array.isArray;
    d = (t8) => u(t8) || "function" == typeof t8?.[Symbol.iterator];
    f = "[ 	\n\f\r]";
    v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
    _ = /-->/g;
    m = />/g;
    p = RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
    g = /'/g;
    $ = /"/g;
    y = /^(?:script|style|textarea|title)$/i;
    x = (t8) => (i10, ...s9) => ({ _$litType$: t8, strings: i10, values: s9 });
    b = x(1);
    w = x(2);
    T = x(3);
    E = Symbol.for("lit-noChange");
    A = Symbol.for("lit-nothing");
    C = /* @__PURE__ */ new WeakMap();
    P = l.createTreeWalker(l, 129);
    N = (t8, i10) => {
      const s9 = t8.length - 1, e14 = [];
      let n9, l4 = 2 === i10 ? "<svg>" : 3 === i10 ? "<math>" : "", c9 = v;
      for (let i11 = 0; i11 < s9; i11++) {
        const s10 = t8[i11];
        let a4, u6, d4 = -1, f7 = 0;
        for (; f7 < s10.length && (c9.lastIndex = f7, u6 = c9.exec(s10), null !== u6); ) f7 = c9.lastIndex, c9 === v ? "!--" === u6[1] ? c9 = _ : void 0 !== u6[1] ? c9 = m : void 0 !== u6[2] ? (y.test(u6[2]) && (n9 = RegExp("</" + u6[2], "g")), c9 = p) : void 0 !== u6[3] && (c9 = p) : c9 === p ? ">" === u6[0] ? (c9 = n9 ?? v, d4 = -1) : void 0 === u6[1] ? d4 = -2 : (d4 = c9.lastIndex - u6[2].length, a4 = u6[1], c9 = void 0 === u6[3] ? p : '"' === u6[3] ? $ : g) : c9 === $ || c9 === g ? c9 = p : c9 === _ || c9 === m ? c9 = v : (c9 = p, n9 = void 0);
        const x3 = c9 === p && t8[i11 + 1].startsWith("/>") ? " " : "";
        l4 += c9 === v ? s10 + r : d4 >= 0 ? (e14.push(a4), s10.slice(0, d4) + h + s10.slice(d4) + o + x3) : s10 + o + (-2 === d4 ? i11 : x3);
      }
      return [V(t8, l4 + (t8[s9] || "<?>") + (2 === i10 ? "</svg>" : 3 === i10 ? "</math>" : "")), e14];
    };
    S = class _S {
      constructor({ strings: t8, _$litType$: i10 }, e14) {
        let r11;
        this.parts = [];
        let l4 = 0, a4 = 0;
        const u6 = t8.length - 1, d4 = this.parts, [f7, v4] = N(t8, i10);
        if (this.el = _S.createElement(f7, e14), P.currentNode = this.el.content, 2 === i10 || 3 === i10) {
          const t9 = this.el.content.firstChild;
          t9.replaceWith(...t9.childNodes);
        }
        for (; null !== (r11 = P.nextNode()) && d4.length < u6; ) {
          if (1 === r11.nodeType) {
            if (r11.hasAttributes()) for (const t9 of r11.getAttributeNames()) if (t9.endsWith(h)) {
              const i11 = v4[a4++], s9 = r11.getAttribute(t9).split(o), e15 = /([.?@])?(.*)/.exec(i11);
              d4.push({ type: 1, index: l4, name: e15[2], strings: s9, ctor: "." === e15[1] ? I : "?" === e15[1] ? L : "@" === e15[1] ? z : H }), r11.removeAttribute(t9);
            } else t9.startsWith(o) && (d4.push({ type: 6, index: l4 }), r11.removeAttribute(t9));
            if (y.test(r11.tagName)) {
              const t9 = r11.textContent.split(o), i11 = t9.length - 1;
              if (i11 > 0) {
                r11.textContent = s ? s.emptyScript : "";
                for (let s9 = 0; s9 < i11; s9++) r11.append(t9[s9], c()), P.nextNode(), d4.push({ type: 2, index: ++l4 });
                r11.append(t9[i11], c());
              }
            }
          } else if (8 === r11.nodeType) if (r11.data === n) d4.push({ type: 2, index: l4 });
          else {
            let t9 = -1;
            for (; -1 !== (t9 = r11.data.indexOf(o, t9 + 1)); ) d4.push({ type: 7, index: l4 }), t9 += o.length - 1;
          }
          l4++;
        }
      }
      static createElement(t8, i10) {
        const s9 = l.createElement("template");
        return s9.innerHTML = t8, s9;
      }
    };
    R = class {
      constructor(t8, i10) {
        this._$AV = [], this._$AN = void 0, this._$AD = t8, this._$AM = i10;
      }
      get parentNode() {
        return this._$AM.parentNode;
      }
      get _$AU() {
        return this._$AM._$AU;
      }
      u(t8) {
        const { el: { content: i10 }, parts: s9 } = this._$AD, e14 = (t8?.creationScope ?? l).importNode(i10, true);
        P.currentNode = e14;
        let h7 = P.nextNode(), o10 = 0, n9 = 0, r11 = s9[0];
        for (; void 0 !== r11; ) {
          if (o10 === r11.index) {
            let i11;
            2 === r11.type ? i11 = new k(h7, h7.nextSibling, this, t8) : 1 === r11.type ? i11 = new r11.ctor(h7, r11.name, r11.strings, this, t8) : 6 === r11.type && (i11 = new Z(h7, this, t8)), this._$AV.push(i11), r11 = s9[++n9];
          }
          o10 !== r11?.index && (h7 = P.nextNode(), o10++);
        }
        return P.currentNode = l, e14;
      }
      p(t8) {
        let i10 = 0;
        for (const s9 of this._$AV) void 0 !== s9 && (void 0 !== s9.strings ? (s9._$AI(t8, s9, i10), i10 += s9.strings.length - 2) : s9._$AI(t8[i10])), i10++;
      }
    };
    k = class _k {
      get _$AU() {
        return this._$AM?._$AU ?? this._$Cv;
      }
      constructor(t8, i10, s9, e14) {
        this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t8, this._$AB = i10, this._$AM = s9, this.options = e14, this._$Cv = e14?.isConnected ?? true;
      }
      get parentNode() {
        let t8 = this._$AA.parentNode;
        const i10 = this._$AM;
        return void 0 !== i10 && 11 === t8?.nodeType && (t8 = i10.parentNode), t8;
      }
      get startNode() {
        return this._$AA;
      }
      get endNode() {
        return this._$AB;
      }
      _$AI(t8, i10 = this) {
        t8 = M(this, t8, i10), a(t8) ? t8 === A || null == t8 || "" === t8 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t8 !== this._$AH && t8 !== E && this._(t8) : void 0 !== t8._$litType$ ? this.$(t8) : void 0 !== t8.nodeType ? this.T(t8) : d(t8) ? this.k(t8) : this._(t8);
      }
      O(t8) {
        return this._$AA.parentNode.insertBefore(t8, this._$AB);
      }
      T(t8) {
        this._$AH !== t8 && (this._$AR(), this._$AH = this.O(t8));
      }
      _(t8) {
        this._$AH !== A && a(this._$AH) ? this._$AA.nextSibling.data = t8 : this.T(l.createTextNode(t8)), this._$AH = t8;
      }
      $(t8) {
        const { values: i10, _$litType$: s9 } = t8, e14 = "number" == typeof s9 ? this._$AC(t8) : (void 0 === s9.el && (s9.el = S.createElement(V(s9.h, s9.h[0]), this.options)), s9);
        if (this._$AH?._$AD === e14) this._$AH.p(i10);
        else {
          const t9 = new R(e14, this), s10 = t9.u(this.options);
          t9.p(i10), this.T(s10), this._$AH = t9;
        }
      }
      _$AC(t8) {
        let i10 = C.get(t8.strings);
        return void 0 === i10 && C.set(t8.strings, i10 = new S(t8)), i10;
      }
      k(t8) {
        u(this._$AH) || (this._$AH = [], this._$AR());
        const i10 = this._$AH;
        let s9, e14 = 0;
        for (const h7 of t8) e14 === i10.length ? i10.push(s9 = new _k(this.O(c()), this.O(c()), this, this.options)) : s9 = i10[e14], s9._$AI(h7), e14++;
        e14 < i10.length && (this._$AR(s9 && s9._$AB.nextSibling, e14), i10.length = e14);
      }
      _$AR(t8 = this._$AA.nextSibling, s9) {
        for (this._$AP?.(false, true, s9); t8 !== this._$AB; ) {
          const s10 = i(t8).nextSibling;
          i(t8).remove(), t8 = s10;
        }
      }
      setConnected(t8) {
        void 0 === this._$AM && (this._$Cv = t8, this._$AP?.(t8));
      }
    };
    H = class {
      get tagName() {
        return this.element.tagName;
      }
      get _$AU() {
        return this._$AM._$AU;
      }
      constructor(t8, i10, s9, e14, h7) {
        this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t8, this.name = i10, this._$AM = e14, this.options = h7, s9.length > 2 || "" !== s9[0] || "" !== s9[1] ? (this._$AH = Array(s9.length - 1).fill(new String()), this.strings = s9) : this._$AH = A;
      }
      _$AI(t8, i10 = this, s9, e14) {
        const h7 = this.strings;
        let o10 = false;
        if (void 0 === h7) t8 = M(this, t8, i10, 0), o10 = !a(t8) || t8 !== this._$AH && t8 !== E, o10 && (this._$AH = t8);
        else {
          const e15 = t8;
          let n9, r11;
          for (t8 = h7[0], n9 = 0; n9 < h7.length - 1; n9++) r11 = M(this, e15[s9 + n9], i10, n9), r11 === E && (r11 = this._$AH[n9]), o10 ||= !a(r11) || r11 !== this._$AH[n9], r11 === A ? t8 = A : t8 !== A && (t8 += (r11 ?? "") + h7[n9 + 1]), this._$AH[n9] = r11;
        }
        o10 && !e14 && this.j(t8);
      }
      j(t8) {
        t8 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t8 ?? "");
      }
    };
    I = class extends H {
      constructor() {
        super(...arguments), this.type = 3;
      }
      j(t8) {
        this.element[this.name] = t8 === A ? void 0 : t8;
      }
    };
    L = class extends H {
      constructor() {
        super(...arguments), this.type = 4;
      }
      j(t8) {
        this.element.toggleAttribute(this.name, !!t8 && t8 !== A);
      }
    };
    z = class extends H {
      constructor(t8, i10, s9, e14, h7) {
        super(t8, i10, s9, e14, h7), this.type = 5;
      }
      _$AI(t8, i10 = this) {
        if ((t8 = M(this, t8, i10, 0) ?? A) === E) return;
        const s9 = this._$AH, e14 = t8 === A && s9 !== A || t8.capture !== s9.capture || t8.once !== s9.once || t8.passive !== s9.passive, h7 = t8 !== A && (s9 === A || e14);
        e14 && this.element.removeEventListener(this.name, this, s9), h7 && this.element.addEventListener(this.name, this, t8), this._$AH = t8;
      }
      handleEvent(t8) {
        "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t8) : this._$AH.handleEvent(t8);
      }
    };
    Z = class {
      constructor(t8, i10, s9) {
        this.element = t8, this.type = 6, this._$AN = void 0, this._$AM = i10, this.options = s9;
      }
      get _$AU() {
        return this._$AM._$AU;
      }
      _$AI(t8) {
        M(this, t8);
      }
    };
    j = { M: h, P: o, A: n, C: 1, L: N, R, D: d, V: M, I: k, H, N: L, U: z, B: I, F: Z };
    B = t.litHtmlPolyfillSupport;
    B?.(S, k), (t.litHtmlVersions ??= []).push("3.3.3");
    D = (t8, i10, s9) => {
      const e14 = s9?.renderBefore ?? i10;
      let h7 = e14._$litPart$;
      if (void 0 === h7) {
        const t9 = s9?.renderBefore ?? null;
        e14._$litPart$ = h7 = new k(i10.insertBefore(c(), t9), t9, void 0, s9 ?? {});
      }
      return h7._$AI(t8), h7;
    };
  }
});

// ../frontend/node_modules/.pnpm/lit@3.3.3/node_modules/lit/html.js
var init_html = __esm({
  "../frontend/node_modules/.pnpm/lit@3.3.3/node_modules/lit/html.js"() {
    init_lit_html();
  }
});

// ../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directive.js
var t2, e2, i2;
var init_directive = __esm({
  "../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directive.js"() {
    t2 = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4, EVENT: 5, ELEMENT: 6 };
    e2 = (t8) => (...e14) => ({ _$litDirective$: t8, values: e14 });
    i2 = class {
      constructor(t8) {
      }
      get _$AU() {
        return this._$AM._$AU;
      }
      _$AT(t8, e14, i10) {
        this._$Ct = t8, this._$AM = e14, this._$Ci = i10;
      }
      _$AS(t8, e14) {
        return this.update(t8, e14);
      }
      update(t8, e14) {
        return this.render(...e14);
      }
    };
  }
});

// ../frontend/node_modules/.pnpm/lit@3.3.3/node_modules/lit/directive.js
var init_directive2 = __esm({
  "../frontend/node_modules/.pnpm/lit@3.3.3/node_modules/lit/directive.js"() {
    init_directive();
  }
});

// ../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directive-helpers.js
var t3, i3, r2, s2, v2, u2, m2, p2, M2, h2;
var init_directive_helpers = __esm({
  "../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directive-helpers.js"() {
    init_lit_html();
    ({ I: t3 } = j);
    i3 = (o10) => o10;
    r2 = (o10) => void 0 === o10.strings;
    s2 = () => document.createComment("");
    v2 = (o10, n9, e14) => {
      const l4 = o10._$AA.parentNode, d4 = void 0 === n9 ? o10._$AB : n9._$AA;
      if (void 0 === e14) {
        const i10 = l4.insertBefore(s2(), d4), n10 = l4.insertBefore(s2(), d4);
        e14 = new t3(i10, n10, o10, o10.options);
      } else {
        const t8 = e14._$AB.nextSibling, n10 = e14._$AM, c9 = n10 !== o10;
        if (c9) {
          let t9;
          e14._$AQ?.(o10), e14._$AM = o10, void 0 !== e14._$AP && (t9 = o10._$AU) !== n10._$AU && e14._$AP(t9);
        }
        if (t8 !== d4 || c9) {
          let o11 = e14._$AA;
          for (; o11 !== t8; ) {
            const t9 = i3(o11).nextSibling;
            i3(l4).insertBefore(o11, d4), o11 = t9;
          }
        }
      }
      return e14;
    };
    u2 = (o10, t8, i10 = o10) => (o10._$AI(t8, i10), o10);
    m2 = {};
    p2 = (o10, t8 = m2) => o10._$AH = t8;
    M2 = (o10) => o10._$AH;
    h2 = (o10) => {
      o10._$AR(), o10._$AA.remove();
    };
  }
});

// ../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/async-directive.js
function h3(i10) {
  void 0 !== this._$AN ? (o2(this), this._$AM = i10, r3(this)) : this._$AM = i10;
}
function n2(i10, t8 = false, e14 = 0) {
  const r11 = this._$AH, h7 = this._$AN;
  if (void 0 !== h7 && 0 !== h7.size) if (t8) if (Array.isArray(r11)) for (let i11 = e14; i11 < r11.length; i11++) s3(r11[i11], false), o2(r11[i11]);
  else null != r11 && (s3(r11, false), o2(r11));
  else s3(this, i10);
}
var s3, o2, r3, c2, f2;
var init_async_directive = __esm({
  "../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/async-directive.js"() {
    init_directive_helpers();
    init_directive();
    init_directive();
    s3 = (i10, t8) => {
      const e14 = i10._$AN;
      if (void 0 === e14) return false;
      for (const i11 of e14) i11._$AO?.(t8, false), s3(i11, t8);
      return true;
    };
    o2 = (i10) => {
      let t8, e14;
      do {
        if (void 0 === (t8 = i10._$AM)) break;
        e14 = t8._$AN, e14.delete(i10), i10 = t8;
      } while (0 === e14?.size);
    };
    r3 = (i10) => {
      for (let t8; t8 = i10._$AM; i10 = t8) {
        let e14 = t8._$AN;
        if (void 0 === e14) t8._$AN = e14 = /* @__PURE__ */ new Set();
        else if (e14.has(i10)) break;
        e14.add(i10), c2(t8);
      }
    };
    c2 = (i10) => {
      i10.type == t2.CHILD && (i10._$AP ??= n2, i10._$AQ ??= h3);
    };
    f2 = class extends i2 {
      constructor() {
        super(...arguments), this._$AN = void 0;
      }
      _$AT(i10, t8, e14) {
        super._$AT(i10, t8, e14), r3(this), this.isConnected = i10._$AU;
      }
      _$AO(i10, t8 = true) {
        i10 !== this.isConnected && (this.isConnected = i10, i10 ? this.reconnected?.() : this.disconnected?.()), t8 && (s3(this, i10), o2(this));
      }
      setValue(t8) {
        if (r2(this._$Ct)) this._$Ct._$AI(t8, this);
        else {
          const i10 = [...this._$Ct._$AH];
          i10[this._$Ci] = t8, this._$Ct._$AI(i10, this, 0);
        }
      }
      disconnected() {
      }
      reconnected() {
      }
    };
  }
});

// ../frontend/node_modules/.pnpm/lit@3.3.3/node_modules/lit/async-directive.js
var init_async_directive2 = __esm({
  "../frontend/node_modules/.pnpm/lit@3.3.3/node_modules/lit/async-directive.js"() {
    init_async_directive();
  }
});

// ../frontend/node_modules/.pnpm/@lit-labs+motion@1.1.0/node_modules/@lit-labs/motion/animate-controller.js
var i4, t4;
var init_animate_controller = __esm({
  "../frontend/node_modules/.pnpm/@lit-labs+motion@1.1.0/node_modules/@lit-labs/motion/animate-controller.js"() {
    i4 = /* @__PURE__ */ new WeakMap();
    t4 = class {
      constructor(t8, s9) {
        this.startPaused = false, this.disabled = false, this.clients = /* @__PURE__ */ new Set(), this.pendingComplete = false, this.host = t8, this.defaultOptions = s9.defaultOptions || {}, this.startPaused = !!s9.startPaused, this.disabled = !!s9.disabled, this.onComplete = s9.onComplete, i4.set(this.host, this);
      }
      async add(i10) {
        this.clients.add(i10), this.startPaused && i10.webAnimation?.pause(), this.pendingComplete = true, await i10.finished, this.pendingComplete && !this.isAnimating && (this.pendingComplete = false, this.onComplete?.());
      }
      remove(i10) {
        this.clients.delete(i10);
      }
      pause() {
        this.clients.forEach((i10) => i10.webAnimation?.pause());
      }
      play() {
        this.clients.forEach((i10) => i10.webAnimation?.play());
      }
      cancel() {
        this.clients.forEach((i10) => i10.webAnimation?.cancel()), this.clients.clear();
      }
      finish() {
        this.clients.forEach((i10) => i10.webAnimation?.finish()), this.clients.clear();
      }
      togglePlay() {
        this.isPlaying ? this.pause() : this.play();
      }
      get isAnimating() {
        return this.clients.size > 0;
      }
      get isPlaying() {
        return Array.from(this.clients).some((i10) => "running" === i10.webAnimation?.playState);
      }
      async finished() {
        await Promise.all(Array.from(this.clients).map((i10) => i10.finished));
      }
    };
  }
});

// ../frontend/node_modules/.pnpm/@lit-labs+motion@1.1.0/node_modules/@lit-labs/motion/animate.js
var o3, r4, n3, a2, v3, g2, w2, N2, A2, b2, j2, x2, F;
var init_animate = __esm({
  "../frontend/node_modules/.pnpm/@lit-labs+motion@1.1.0/node_modules/@lit-labs/motion/animate.js"() {
    init_html();
    init_directive2();
    init_async_directive2();
    init_animate_controller();
    init_animate_controller();
    o3 = 0;
    r4 = /* @__PURE__ */ new Map();
    n3 = /* @__PURE__ */ new WeakSet();
    a2 = () => new Promise((t8) => requestAnimationFrame(t8));
    v3 = [{ opacity: 0 }, { opacity: 1 }];
    g2 = (t8, i10) => {
      const s9 = t8 - i10;
      return 0 === s9 ? void 0 : s9;
    };
    w2 = (t8, i10) => {
      const s9 = t8 / i10;
      return 1 === s9 ? void 0 : s9;
    };
    N2 = { left: (t8, i10) => {
      const s9 = g2(t8, i10);
      return { value: s9, transform: null == s9 || isNaN(s9) ? void 0 : `translateX(${s9}px)` };
    }, top: (t8, i10) => {
      const s9 = g2(t8, i10);
      return { value: s9, transform: null == s9 || isNaN(s9) ? void 0 : `translateY(${s9}px)` };
    }, width: (t8, i10) => {
      let s9;
      0 === i10 && (i10 = 1, s9 = { width: "1px" });
      const e14 = w2(t8, i10);
      return { value: e14, overrideFrom: s9, transform: null == e14 || isNaN(e14) ? void 0 : `scaleX(${e14})` };
    }, height: (t8, i10) => {
      let s9;
      0 === i10 && (i10 = 1, s9 = { height: "1px" });
      const e14 = w2(t8, i10);
      return { value: e14, overrideFrom: s9, transform: null == e14 || isNaN(e14) ? void 0 : `scaleY(${e14})` };
    } };
    A2 = { duration: 333, easing: "ease-in-out" };
    b2 = ["left", "top", "width", "height", "opacity", "color", "background"];
    j2 = /* @__PURE__ */ new WeakMap();
    x2 = class extends f2 {
      constructor(t8) {
        if (super(t8), this.t = false, this.i = null, this.o = null, this.h = true, this.shouldLog = false, t8.type === t2.CHILD) throw Error("The `animate` directive must be used in attribute position.");
        this.createFinished();
      }
      createFinished() {
        this.resolveFinished?.(), this.finished = new Promise((t8) => {
          this.l = t8;
        });
      }
      async resolveFinished() {
        this.l?.(), this.l = void 0;
      }
      render(i10) {
        return A;
      }
      getController() {
        return i4.get(this.u);
      }
      isDisabled() {
        return this.options.disabled || this.getController()?.disabled;
      }
      update(t8, [i10]) {
        const s9 = void 0 === this.u;
        return s9 && (this.u = t8.options?.host, this.u.addController(this), this.u.updateComplete.then((t9) => this.t = true), this.element = t8.element, j2.set(this.element, this)), this.optionsOrCallback = i10, (s9 || "function" != typeof i10) && this.m(i10), this.render(i10);
      }
      m(t8) {
        t8 = t8 ?? {};
        const i10 = this.getController();
        void 0 !== i10 && ((t8 = { ...i10.defaultOptions, ...t8 }).keyframeOptions = { ...i10.defaultOptions.keyframeOptions, ...t8.keyframeOptions }), t8.properties ??= b2, this.options = t8;
      }
      p() {
        const t8 = {}, i10 = this.element.getBoundingClientRect(), s9 = getComputedStyle(this.element);
        return this.options.properties.forEach((e14) => {
          const h7 = i10[e14] ?? (N2[e14] ? void 0 : s9[e14]), o10 = Number(h7);
          t8[e14] = isNaN(o10) ? h7 + "" : o10;
        }), t8;
      }
      v() {
        let t8, i10 = true;
        return this.options.guard && (t8 = this.options.guard(), i10 = ((t9, i11) => {
          if (Array.isArray(t9)) {
            if (Array.isArray(i11) && i11.length === t9.length && t9.every((t10, s9) => t10 === i11[s9])) return false;
          } else if (i11 === t9) return false;
          return true;
        })(t8, this._)), this.h = this.t && !this.isDisabled() && !this.isAnimating() && i10 && this.element.isConnected, this.h && (this._ = Array.isArray(t8) ? Array.from(t8) : t8), this.h;
      }
      hostUpdate() {
        "function" == typeof this.optionsOrCallback && this.m(this.optionsOrCallback()), this.v() && (this.A = this.p(), this.i = this.i ?? this.element.parentNode, this.o = this.element.nextSibling);
      }
      async hostUpdated() {
        if (!this.h || !this.element.isConnected || this.options.skipInitial && !this.isHostRendered) return;
        let t8;
        this.prepare(), await a2;
        const i10 = this.P(), s9 = this.V(this.options.keyframeOptions, i10), e14 = this.p();
        if (void 0 !== this.A) {
          const { from: s10, to: h7 } = this.O(this.A, e14, i10);
          this.log("measured", [this.A, e14, s10, h7]), t8 = this.calculateKeyframes(s10, h7);
        } else {
          const s10 = r4.get(this.options.inId);
          if (s10) {
            r4.delete(this.options.inId);
            const { from: h7, to: n9 } = this.O(s10, e14, i10);
            t8 = this.calculateKeyframes(h7, n9), t8 = this.options.in ? [{ ...this.options.in[0], ...t8[0] }, ...this.options.in.slice(1), t8[1]] : t8, o3++, t8.forEach((t9) => t9.zIndex = o3);
          } else this.options.in && (t8 = [...this.options.in, {}]);
        }
        this.animate(t8, s9);
      }
      resetStyles() {
        void 0 !== this.j && (this.element.setAttribute("style", this.j ?? ""), this.j = void 0);
      }
      commitStyles() {
        this.j = this.element.getAttribute("style"), this.webAnimation?.commitStyles(), this.webAnimation?.cancel();
      }
      reconnected() {
      }
      async disconnected() {
        if (!this.h) return;
        if (void 0 !== this.options.id && r4.set(this.options.id, this.A), void 0 === this.options.out) return;
        if (this.prepare(), await a2(), this.i?.isConnected) {
          const t9 = this.o && this.o.parentNode === this.i ? this.o : null;
          if (this.i.insertBefore(this.element, t9), this.options.stabilizeOut) {
            const t10 = this.p();
            this.log("stabilizing out");
            const i10 = this.A.left - t10.left, s9 = this.A.top - t10.top;
            !("static" === getComputedStyle(this.element).position) || 0 === i10 && 0 === s9 || (this.element.style.position = "relative"), 0 !== i10 && (this.element.style.left = i10 + "px"), 0 !== s9 && (this.element.style.top = s9 + "px");
          }
        }
        const t8 = this.V(this.options.keyframeOptions);
        await this.animate(this.options.out, t8), this.element.remove();
      }
      prepare() {
        this.createFinished();
      }
      start() {
        this.options.onStart?.(this);
      }
      didFinish(t8) {
        t8 && this.options.onComplete?.(this), this.A = void 0, this.animatingProperties = void 0, this.frames = void 0, this.resolveFinished();
      }
      P() {
        const t8 = [];
        for (let i10 = this.element.parentNode; i10; i10 = i10?.parentNode) {
          const s9 = j2.get(i10);
          s9 && !s9.isDisabled() && s9 && t8.push(s9);
        }
        return t8;
      }
      get isHostRendered() {
        const t8 = n3.has(this.u);
        return t8 || this.u.updateComplete.then(() => {
          n3.add(this.u);
        }), t8;
      }
      V(t8, i10 = this.P()) {
        const s9 = { ...A2 };
        return i10.forEach((t9) => Object.assign(s9, t9.options.keyframeOptions)), Object.assign(s9, t8), s9;
      }
      O(t8, i10, s9) {
        t8 = { ...t8 }, i10 = { ...i10 };
        const e14 = s9.map((t9) => t9.animatingProperties).filter((t9) => void 0 !== t9);
        let h7 = 1, o10 = 1;
        return e14.length > 0 && (e14.forEach((t9) => {
          t9.width && (h7 /= t9.width), t9.height && (o10 /= t9.height);
        }), void 0 !== t8.left && void 0 !== i10.left && (t8.left = h7 * t8.left, i10.left = h7 * i10.left), void 0 !== t8.top && void 0 !== i10.top && (t8.top = o10 * t8.top, i10.top = o10 * i10.top)), { from: t8, to: i10 };
      }
      calculateKeyframes(t8, i10, s9 = false) {
        const e14 = {}, h7 = {};
        let o10 = false;
        const r11 = {};
        for (const s10 in i10) {
          const n9 = t8[s10], a4 = i10[s10];
          if (s10 in N2) {
            const t9 = N2[s10];
            if (void 0 === n9 || void 0 === a4) continue;
            const i11 = t9(n9, a4);
            void 0 !== i11.transform && (r11[s10] = i11.value, o10 = true, e14.transform = `${e14.transform ?? ""} ${i11.transform}`, void 0 !== i11.overrideFrom && Object.assign(e14, i11.overrideFrom));
          } else n9 !== a4 && void 0 !== n9 && void 0 !== a4 && (o10 = true, e14[s10] = n9, h7[s10] = a4);
        }
        return e14.transformOrigin = h7.transformOrigin = s9 ? "center center" : "top left", this.animatingProperties = r11, o10 ? [e14, h7] : void 0;
      }
      async animate(t8, i10 = this.options.keyframeOptions) {
        this.start(), this.frames = t8;
        let s9 = false;
        if (!this.isAnimating() && !this.isDisabled() && (this.options.onFrames && (this.frames = t8 = this.options.onFrames(this), this.log("modified frames", t8)), void 0 !== t8)) {
          this.log("animate", [t8, i10]), s9 = true, this.webAnimation = this.element.animate(t8, i10);
          const e14 = this.getController();
          e14?.add(this);
          try {
            await this.webAnimation.finished;
          } catch (t9) {
          }
          e14?.remove(this);
        }
        return this.didFinish(s9), s9;
      }
      isAnimating() {
        return "running" === this.webAnimation?.playState || this.webAnimation?.pending;
      }
      log(t8, i10) {
        this.shouldLog && !this.isDisabled() && console.log(t8, this.options.id, i10);
      }
    };
    F = e2(x2);
  }
});

// ../frontend/node_modules/.pnpm/@lit-labs+motion@1.1.0/node_modules/@lit-labs/motion/position.js
var r5, e3, h4;
var init_position = __esm({
  "../frontend/node_modules/.pnpm/@lit-labs+motion@1.1.0/node_modules/@lit-labs/motion/position.js"() {
    init_html();
    init_directive2();
    init_async_directive2();
    r5 = ["top", "right", "bottom", "left"];
    e3 = class extends f2 {
      constructor(t8) {
        if (super(t8), t8.type !== t2.ELEMENT) throw Error("The `position` directive must be used in attribute position.");
      }
      render(i10, s9) {
        return A;
      }
      update(t8, [i10, s9]) {
        return void 0 === this.u && (this.u = t8.options?.host, this.u.addController(this)), this.C = t8.element, this.N = i10, this.S = s9 ?? ["left", "top", "width", "height"], this.render(i10, s9);
      }
      hostUpdated() {
        this.F();
      }
      F() {
        const t8 = "function" == typeof this.N ? this.N() : this.N?.value, i10 = t8.offsetParent;
        if (void 0 === t8 || !i10) return;
        const s9 = t8.getBoundingClientRect(), o10 = i10.getBoundingClientRect();
        this.S?.forEach((t9) => {
          const i11 = r5.includes(t9) ? s9[t9] - o10[t9] : s9[t9];
          this.C.style[t9] = i11 + "px";
        });
      }
    };
    h4 = e2(e3);
  }
});

// ../frontend/node_modules/.pnpm/@lit-labs+motion@1.1.0/node_modules/@lit-labs/motion/index.js
var init_motion = __esm({
  "../frontend/node_modules/.pnpm/@lit-labs+motion@1.1.0/node_modules/@lit-labs/motion/index.js"() {
    init_animate();
    init_animate_controller();
    init_position();
  }
});

// ../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/css-tag.js
var t5, e4, s4, o4, n4, r6, i5, S2, c4;
var init_css_tag = __esm({
  "../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/css-tag.js"() {
    t5 = globalThis;
    e4 = t5.ShadowRoot && (void 0 === t5.ShadyCSS || t5.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
    s4 = Symbol();
    o4 = /* @__PURE__ */ new WeakMap();
    n4 = class {
      constructor(t8, e14, o10) {
        if (this._$cssResult$ = true, o10 !== s4) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
        this.cssText = t8, this.t = e14;
      }
      get styleSheet() {
        let t8 = this.o;
        const s9 = this.t;
        if (e4 && void 0 === t8) {
          const e14 = void 0 !== s9 && 1 === s9.length;
          e14 && (t8 = o4.get(s9)), void 0 === t8 && ((this.o = t8 = new CSSStyleSheet()).replaceSync(this.cssText), e14 && o4.set(s9, t8));
        }
        return t8;
      }
      toString() {
        return this.cssText;
      }
    };
    r6 = (t8) => new n4("string" == typeof t8 ? t8 : t8 + "", void 0, s4);
    i5 = (t8, ...e14) => {
      const o10 = 1 === t8.length ? t8[0] : e14.reduce((e15, s9, o11) => e15 + ((t9) => {
        if (true === t9._$cssResult$) return t9.cssText;
        if ("number" == typeof t9) return t9;
        throw Error("Value passed to 'css' function must be a 'css' function result: " + t9 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
      })(s9) + t8[o11 + 1], t8[0]);
      return new n4(o10, t8, s4);
    };
    S2 = (s9, o10) => {
      if (e4) s9.adoptedStyleSheets = o10.map((t8) => t8 instanceof CSSStyleSheet ? t8 : t8.styleSheet);
      else for (const e14 of o10) {
        const o11 = document.createElement("style"), n9 = t5.litNonce;
        void 0 !== n9 && o11.setAttribute("nonce", n9), o11.textContent = e14.cssText, s9.appendChild(o11);
      }
    };
    c4 = e4 ? (t8) => t8 : (t8) => t8 instanceof CSSStyleSheet ? ((t9) => {
      let e14 = "";
      for (const s9 of t9.cssRules) e14 += s9.cssText;
      return r6(e14);
    })(t8) : t8;
  }
});

// ../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/reactive-element.js
var i6, e5, h5, r7, o5, n5, a3, c5, l3, p4, d3, u4, f4, b3, y3;
var init_reactive_element = __esm({
  "../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/reactive-element.js"() {
    init_css_tag();
    init_css_tag();
    ({ is: i6, defineProperty: e5, getOwnPropertyDescriptor: h5, getOwnPropertyNames: r7, getOwnPropertySymbols: o5, getPrototypeOf: n5 } = Object);
    a3 = globalThis;
    c5 = a3.trustedTypes;
    l3 = c5 ? c5.emptyScript : "";
    p4 = a3.reactiveElementPolyfillSupport;
    d3 = (t8, s9) => t8;
    u4 = { toAttribute(t8, s9) {
      switch (s9) {
        case Boolean:
          t8 = t8 ? l3 : null;
          break;
        case Object:
        case Array:
          t8 = null == t8 ? t8 : JSON.stringify(t8);
      }
      return t8;
    }, fromAttribute(t8, s9) {
      let i10 = t8;
      switch (s9) {
        case Boolean:
          i10 = null !== t8;
          break;
        case Number:
          i10 = null === t8 ? null : Number(t8);
          break;
        case Object:
        case Array:
          try {
            i10 = JSON.parse(t8);
          } catch (t9) {
            i10 = null;
          }
      }
      return i10;
    } };
    f4 = (t8, s9) => !i6(t8, s9);
    b3 = { attribute: true, type: String, converter: u4, reflect: false, useDefault: false, hasChanged: f4 };
    Symbol.metadata ??= Symbol("metadata"), a3.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
    y3 = class extends HTMLElement {
      static addInitializer(t8) {
        this._$Ei(), (this.l ??= []).push(t8);
      }
      static get observedAttributes() {
        return this.finalize(), this._$Eh && [...this._$Eh.keys()];
      }
      static createProperty(t8, s9 = b3) {
        if (s9.state && (s9.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t8) && ((s9 = Object.create(s9)).wrapped = true), this.elementProperties.set(t8, s9), !s9.noAccessor) {
          const i10 = Symbol(), h7 = this.getPropertyDescriptor(t8, i10, s9);
          void 0 !== h7 && e5(this.prototype, t8, h7);
        }
      }
      static getPropertyDescriptor(t8, s9, i10) {
        const { get: e14, set: r11 } = h5(this.prototype, t8) ?? { get() {
          return this[s9];
        }, set(t9) {
          this[s9] = t9;
        } };
        return { get: e14, set(s10) {
          const h7 = e14?.call(this);
          r11?.call(this, s10), this.requestUpdate(t8, h7, i10);
        }, configurable: true, enumerable: true };
      }
      static getPropertyOptions(t8) {
        return this.elementProperties.get(t8) ?? b3;
      }
      static _$Ei() {
        if (this.hasOwnProperty(d3("elementProperties"))) return;
        const t8 = n5(this);
        t8.finalize(), void 0 !== t8.l && (this.l = [...t8.l]), this.elementProperties = new Map(t8.elementProperties);
      }
      static finalize() {
        if (this.hasOwnProperty(d3("finalized"))) return;
        if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d3("properties"))) {
          const t9 = this.properties, s9 = [...r7(t9), ...o5(t9)];
          for (const i10 of s9) this.createProperty(i10, t9[i10]);
        }
        const t8 = this[Symbol.metadata];
        if (null !== t8) {
          const s9 = litPropertyMetadata.get(t8);
          if (void 0 !== s9) for (const [t9, i10] of s9) this.elementProperties.set(t9, i10);
        }
        this._$Eh = /* @__PURE__ */ new Map();
        for (const [t9, s9] of this.elementProperties) {
          const i10 = this._$Eu(t9, s9);
          void 0 !== i10 && this._$Eh.set(i10, t9);
        }
        this.elementStyles = this.finalizeStyles(this.styles);
      }
      static finalizeStyles(s9) {
        const i10 = [];
        if (Array.isArray(s9)) {
          const e14 = new Set(s9.flat(1 / 0).reverse());
          for (const s10 of e14) i10.unshift(c4(s10));
        } else void 0 !== s9 && i10.push(c4(s9));
        return i10;
      }
      static _$Eu(t8, s9) {
        const i10 = s9.attribute;
        return false === i10 ? void 0 : "string" == typeof i10 ? i10 : "string" == typeof t8 ? t8.toLowerCase() : void 0;
      }
      constructor() {
        super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
      }
      _$Ev() {
        this._$ES = new Promise((t8) => this.enableUpdating = t8), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t8) => t8(this));
      }
      addController(t8) {
        (this._$EO ??= /* @__PURE__ */ new Set()).add(t8), void 0 !== this.renderRoot && this.isConnected && t8.hostConnected?.();
      }
      removeController(t8) {
        this._$EO?.delete(t8);
      }
      _$E_() {
        const t8 = /* @__PURE__ */ new Map(), s9 = this.constructor.elementProperties;
        for (const i10 of s9.keys()) this.hasOwnProperty(i10) && (t8.set(i10, this[i10]), delete this[i10]);
        t8.size > 0 && (this._$Ep = t8);
      }
      createRenderRoot() {
        const t8 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
        return S2(t8, this.constructor.elementStyles), t8;
      }
      connectedCallback() {
        this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(true), this._$EO?.forEach((t8) => t8.hostConnected?.());
      }
      enableUpdating(t8) {
      }
      disconnectedCallback() {
        this._$EO?.forEach((t8) => t8.hostDisconnected?.());
      }
      attributeChangedCallback(t8, s9, i10) {
        this._$AK(t8, i10);
      }
      _$ET(t8, s9) {
        const i10 = this.constructor.elementProperties.get(t8), e14 = this.constructor._$Eu(t8, i10);
        if (void 0 !== e14 && true === i10.reflect) {
          const h7 = (void 0 !== i10.converter?.toAttribute ? i10.converter : u4).toAttribute(s9, i10.type);
          this._$Em = t8, null == h7 ? this.removeAttribute(e14) : this.setAttribute(e14, h7), this._$Em = null;
        }
      }
      _$AK(t8, s9) {
        const i10 = this.constructor, e14 = i10._$Eh.get(t8);
        if (void 0 !== e14 && this._$Em !== e14) {
          const t9 = i10.getPropertyOptions(e14), h7 = "function" == typeof t9.converter ? { fromAttribute: t9.converter } : void 0 !== t9.converter?.fromAttribute ? t9.converter : u4;
          this._$Em = e14;
          const r11 = h7.fromAttribute(s9, t9.type);
          this[e14] = r11 ?? this._$Ej?.get(e14) ?? r11, this._$Em = null;
        }
      }
      requestUpdate(t8, s9, i10, e14 = false, h7) {
        if (void 0 !== t8) {
          const r11 = this.constructor;
          if (false === e14 && (h7 = this[t8]), i10 ??= r11.getPropertyOptions(t8), !((i10.hasChanged ?? f4)(h7, s9) || i10.useDefault && i10.reflect && h7 === this._$Ej?.get(t8) && !this.hasAttribute(r11._$Eu(t8, i10)))) return;
          this.C(t8, s9, i10);
        }
        false === this.isUpdatePending && (this._$ES = this._$EP());
      }
      C(t8, s9, { useDefault: i10, reflect: e14, wrapped: h7 }, r11) {
        i10 && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t8) && (this._$Ej.set(t8, r11 ?? s9 ?? this[t8]), true !== h7 || void 0 !== r11) || (this._$AL.has(t8) || (this.hasUpdated || i10 || (s9 = void 0), this._$AL.set(t8, s9)), true === e14 && this._$Em !== t8 && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t8));
      }
      async _$EP() {
        this.isUpdatePending = true;
        try {
          await this._$ES;
        } catch (t9) {
          Promise.reject(t9);
        }
        const t8 = this.scheduleUpdate();
        return null != t8 && await t8, !this.isUpdatePending;
      }
      scheduleUpdate() {
        return this.performUpdate();
      }
      performUpdate() {
        if (!this.isUpdatePending) return;
        if (!this.hasUpdated) {
          if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
            for (const [t10, s10] of this._$Ep) this[t10] = s10;
            this._$Ep = void 0;
          }
          const t9 = this.constructor.elementProperties;
          if (t9.size > 0) for (const [s10, i10] of t9) {
            const { wrapped: t10 } = i10, e14 = this[s10];
            true !== t10 || this._$AL.has(s10) || void 0 === e14 || this.C(s10, void 0, i10, e14);
          }
        }
        let t8 = false;
        const s9 = this._$AL;
        try {
          t8 = this.shouldUpdate(s9), t8 ? (this.willUpdate(s9), this._$EO?.forEach((t9) => t9.hostUpdate?.()), this.update(s9)) : this._$EM();
        } catch (s10) {
          throw t8 = false, this._$EM(), s10;
        }
        t8 && this._$AE(s9);
      }
      willUpdate(t8) {
      }
      _$AE(t8) {
        this._$EO?.forEach((t9) => t9.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t8)), this.updated(t8);
      }
      _$EM() {
        this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
      }
      get updateComplete() {
        return this.getUpdateComplete();
      }
      getUpdateComplete() {
        return this._$ES;
      }
      shouldUpdate(t8) {
        return true;
      }
      update(t8) {
        this._$Eq &&= this._$Eq.forEach((t9) => this._$ET(t9, this[t9])), this._$EM();
      }
      updated(t8) {
      }
      firstUpdated(t8) {
      }
    };
    y3.elementStyles = [], y3.shadowRootOptions = { mode: "open" }, y3[d3("elementProperties")] = /* @__PURE__ */ new Map(), y3[d3("finalized")] = /* @__PURE__ */ new Map(), p4?.({ ReactiveElement: y3 }), (a3.reactiveElementVersions ??= []).push("2.1.2");
  }
});

// ../frontend/node_modules/.pnpm/lit-element@4.2.2/node_modules/lit-element/lit-element.js
var s5, i7, o6;
var init_lit_element = __esm({
  "../frontend/node_modules/.pnpm/lit-element@4.2.2/node_modules/lit-element/lit-element.js"() {
    init_reactive_element();
    init_reactive_element();
    init_lit_html();
    init_lit_html();
    s5 = globalThis;
    i7 = class extends y3 {
      constructor() {
        super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
      }
      createRenderRoot() {
        const t8 = super.createRenderRoot();
        return this.renderOptions.renderBefore ??= t8.firstChild, t8;
      }
      update(t8) {
        const r11 = this.render();
        this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t8), this._$Do = D(r11, this.renderRoot, this.renderOptions);
      }
      connectedCallback() {
        super.connectedCallback(), this._$Do?.setConnected(true);
      }
      disconnectedCallback() {
        super.disconnectedCallback(), this._$Do?.setConnected(false);
      }
      render() {
        return E;
      }
    };
    i7._$litElement$ = true, i7["finalized"] = true, s5.litElementHydrateSupport?.({ LitElement: i7 });
    o6 = s5.litElementPolyfillSupport;
    o6?.({ LitElement: i7 });
    (s5.litElementVersions ??= []).push("4.2.2");
  }
});

// ../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/is-server.js
var o7;
var init_is_server = __esm({
  "../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/is-server.js"() {
    o7 = false;
  }
});

// ../frontend/node_modules/.pnpm/lit@3.3.3/node_modules/lit/index.js
var init_lit = __esm({
  "../frontend/node_modules/.pnpm/lit@3.3.3/node_modules/lit/index.js"() {
    init_reactive_element();
    init_lit_html();
    init_lit_element();
    init_is_server();
  }
});

// ../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/custom-element.js
var t6;
var init_custom_element = __esm({
  "../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/custom-element.js"() {
    t6 = (t8) => (e14, o10) => {
      void 0 !== o10 ? o10.addInitializer(() => {
        customElements.define(t8, e14);
      }) : customElements.define(t8, e14);
    };
  }
});

// ../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/property.js
function n6(t8) {
  return (e14, o10) => "object" == typeof o10 ? r8(t8, e14, o10) : ((t9, e15, o11) => {
    const r11 = e15.hasOwnProperty(o11);
    return e15.constructor.createProperty(o11, t9), r11 ? Object.getOwnPropertyDescriptor(e15, o11) : void 0;
  })(t8, e14, o10);
}
var o8, r8;
var init_property = __esm({
  "../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/property.js"() {
    init_reactive_element();
    o8 = { attribute: true, type: String, converter: u4, reflect: false, hasChanged: f4 };
    r8 = (t8 = o8, e14, r11) => {
      const { kind: n9, metadata: i10 } = r11;
      let s9 = globalThis.litPropertyMetadata.get(i10);
      if (void 0 === s9 && globalThis.litPropertyMetadata.set(i10, s9 = /* @__PURE__ */ new Map()), "setter" === n9 && ((t8 = Object.create(t8)).wrapped = true), s9.set(r11.name, t8), "accessor" === n9) {
        const { name: o10 } = r11;
        return { set(r12) {
          const n10 = e14.get.call(this);
          e14.set.call(this, r12), this.requestUpdate(o10, n10, t8, true, r12);
        }, init(e15) {
          return void 0 !== e15 && this.C(o10, void 0, t8, e15), e15;
        } };
      }
      if ("setter" === n9) {
        const { name: o10 } = r11;
        return function(r12) {
          const n10 = this[o10];
          e14.call(this, r12), this.requestUpdate(o10, n10, t8, true, r12);
        };
      }
      throw Error("Unsupported decorator location: " + n9);
    };
  }
});

// ../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/state.js
function r9(r11) {
  return n6({ ...r11, state: true, attribute: false });
}
var init_state = __esm({
  "../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/state.js"() {
    init_property();
  }
});

// ../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/event-options.js
var init_event_options = __esm({
  "../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/event-options.js"() {
  }
});

// ../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/base.js
var e6;
var init_base = __esm({
  "../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/base.js"() {
    e6 = (e14, t8, c9) => (c9.configurable = true, c9.enumerable = true, Reflect.decorate && "object" != typeof t8 && Object.defineProperty(e14, t8, c9), c9);
  }
});

// ../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query.js
function e7(e14, r11) {
  return (n9, s9, i10) => {
    const o10 = (t8) => t8.renderRoot?.querySelector(e14) ?? null;
    if (r11) {
      const { get: e15, set: r12 } = "object" == typeof s9 ? n9 : i10 ?? (() => {
        const t8 = Symbol();
        return { get() {
          return this[t8];
        }, set(e16) {
          this[t8] = e16;
        } };
      })();
      return e6(n9, s9, { get() {
        let t8 = e15.call(this);
        return void 0 === t8 && (t8 = o10(this), (null !== t8 || this.hasUpdated) && r12.call(this, t8)), t8;
      } });
    }
    return e6(n9, s9, { get() {
      return o10(this);
    } });
  };
}
var init_query = __esm({
  "../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query.js"() {
    init_base();
  }
});

// ../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-all.js
var init_query_all = __esm({
  "../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-all.js"() {
    init_base();
  }
});

// ../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-async.js
var init_query_async = __esm({
  "../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-async.js"() {
    init_base();
  }
});

// ../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-assigned-elements.js
var init_query_assigned_elements = __esm({
  "../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-assigned-elements.js"() {
    init_base();
  }
});

// ../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-assigned-nodes.js
var init_query_assigned_nodes = __esm({
  "../frontend/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-assigned-nodes.js"() {
    init_base();
  }
});

// frontend/node_modules/lit/decorators.js
var init_decorators = __esm({
  "frontend/node_modules/lit/decorators.js"() {
    init_custom_element();
    init_property();
    init_state();
    init_event_options();
    init_query();
    init_query_all();
    init_query_async();
    init_query_assigned_elements();
    init_query_assigned_nodes();
  }
});

// ../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directives/class-map.js
var e8;
var init_class_map = __esm({
  "../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directives/class-map.js"() {
    init_lit_html();
    init_directive();
    e8 = e2(class extends i2 {
      constructor(t8) {
        if (super(t8), t8.type !== t2.ATTRIBUTE || "class" !== t8.name || t8.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
      }
      render(t8) {
        return " " + Object.keys(t8).filter((s9) => t8[s9]).join(" ") + " ";
      }
      update(s9, [i10]) {
        if (void 0 === this.st) {
          this.st = /* @__PURE__ */ new Set(), void 0 !== s9.strings && (this.nt = new Set(s9.strings.join(" ").split(/\s/).filter((t8) => "" !== t8)));
          for (const t8 in i10) i10[t8] && !this.nt?.has(t8) && this.st.add(t8);
          return this.render(i10);
        }
        const r11 = s9.element.classList;
        for (const t8 of this.st) t8 in i10 || (r11.remove(t8), this.st.delete(t8));
        for (const t8 in i10) {
          const s10 = !!i10[t8];
          s10 === this.st.has(t8) || this.nt?.has(t8) || (s10 ? (r11.add(t8), this.st.add(t8)) : (r11.remove(t8), this.st.delete(t8)));
        }
        return E;
      }
    });
  }
});

// frontend/node_modules/lit/directives/class-map.js
var init_class_map2 = __esm({
  "frontend/node_modules/lit/directives/class-map.js"() {
    init_class_map();
  }
});

// ../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directives/repeat.js
var u5, c6;
var init_repeat = __esm({
  "../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directives/repeat.js"() {
    init_lit_html();
    init_directive();
    init_directive_helpers();
    u5 = (e14, s9, t8) => {
      const r11 = /* @__PURE__ */ new Map();
      for (let l4 = s9; l4 <= t8; l4++) r11.set(e14[l4], l4);
      return r11;
    };
    c6 = e2(class extends i2 {
      constructor(e14) {
        if (super(e14), e14.type !== t2.CHILD) throw Error("repeat() can only be used in text expressions");
      }
      dt(e14, s9, t8) {
        let r11;
        void 0 === t8 ? t8 = s9 : void 0 !== s9 && (r11 = s9);
        const l4 = [], o10 = [];
        let i10 = 0;
        for (const s10 of e14) l4[i10] = r11 ? r11(s10, i10) : i10, o10[i10] = t8(s10, i10), i10++;
        return { values: o10, keys: l4 };
      }
      render(e14, s9, t8) {
        return this.dt(e14, s9, t8).values;
      }
      update(s9, [t8, r11, c9]) {
        const d4 = M2(s9), { values: p7, keys: a4 } = this.dt(t8, r11, c9);
        if (!Array.isArray(d4)) return this.ut = a4, p7;
        const h7 = this.ut ??= [], v4 = [];
        let m4, y4, x3 = 0, j3 = d4.length - 1, k5 = 0, w3 = p7.length - 1;
        for (; x3 <= j3 && k5 <= w3; ) if (null === d4[x3]) x3++;
        else if (null === d4[j3]) j3--;
        else if (h7[x3] === a4[k5]) v4[k5] = u2(d4[x3], p7[k5]), x3++, k5++;
        else if (h7[j3] === a4[w3]) v4[w3] = u2(d4[j3], p7[w3]), j3--, w3--;
        else if (h7[x3] === a4[w3]) v4[w3] = u2(d4[x3], p7[w3]), v2(s9, v4[w3 + 1], d4[x3]), x3++, w3--;
        else if (h7[j3] === a4[k5]) v4[k5] = u2(d4[j3], p7[k5]), v2(s9, d4[x3], d4[j3]), j3--, k5++;
        else if (void 0 === m4 && (m4 = u5(a4, k5, w3), y4 = u5(h7, x3, j3)), m4.has(h7[x3])) if (m4.has(h7[j3])) {
          const e14 = y4.get(a4[k5]), t9 = void 0 !== e14 ? d4[e14] : null;
          if (null === t9) {
            const e15 = v2(s9, d4[x3]);
            u2(e15, p7[k5]), v4[k5] = e15;
          } else v4[k5] = u2(t9, p7[k5]), v2(s9, d4[x3], t9), d4[e14] = null;
          k5++;
        } else h2(d4[j3]), j3--;
        else h2(d4[x3]), x3++;
        for (; k5 <= w3; ) {
          const e14 = v2(s9, v4[w3 + 1]);
          u2(e14, p7[k5]), v4[k5++] = e14;
        }
        for (; x3 <= j3; ) {
          const e14 = d4[x3++];
          null !== e14 && h2(e14);
        }
        return this.ut = a4, p2(s9, v4), E;
      }
    });
  }
});

// frontend/node_modules/lit/directives/repeat.js
var init_repeat2 = __esm({
  "frontend/node_modules/lit/directives/repeat.js"() {
    init_repeat();
  }
});

// ../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directives/style-map.js
var n7, i8, o9;
var init_style_map = __esm({
  "../frontend/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directives/style-map.js"() {
    init_lit_html();
    init_directive();
    n7 = "important";
    i8 = " !" + n7;
    o9 = e2(class extends i2 {
      constructor(t8) {
        if (super(t8), t8.type !== t2.ATTRIBUTE || "style" !== t8.name || t8.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
      }
      render(t8) {
        return Object.keys(t8).reduce((e14, r11) => {
          const s9 = t8[r11];
          return null == s9 ? e14 : e14 + `${r11 = r11.includes("-") ? r11 : r11.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${s9};`;
        }, "");
      }
      update(e14, [r11]) {
        const { style: s9 } = e14.element;
        if (void 0 === this.ft) return this.ft = new Set(Object.keys(r11)), this.render(r11);
        for (const t8 of this.ft) null == r11[t8] && (this.ft.delete(t8), t8.includes("-") ? s9.removeProperty(t8) : s9[t8] = null);
        for (const t8 in r11) {
          const e15 = r11[t8];
          if (null != e15) {
            this.ft.add(t8);
            const r12 = "string" == typeof e15 && e15.endsWith(i8);
            t8.includes("-") || r12 ? s9.setProperty(t8, r12 ? e15.slice(0, -11) : e15, r12 ? n7 : "") : s9[t8] = e15;
          }
        }
        return E;
      }
    });
  }
});

// frontend/node_modules/lit/directives/style-map.js
var init_style_map2 = __esm({
  "frontend/node_modules/lit/directives/style-map.js"() {
    init_style_map();
  }
});

// ../frontend/node_modules/.pnpm/memoize-one@6.0.0/node_modules/memoize-one/dist/memoize-one.esm.js
function isEqual(first, second) {
  if (first === second) {
    return true;
  }
  if (safeIsNaN(first) && safeIsNaN(second)) {
    return true;
  }
  return false;
}
function areInputsEqual(newInputs, lastInputs) {
  if (newInputs.length !== lastInputs.length) {
    return false;
  }
  for (var i10 = 0; i10 < newInputs.length; i10++) {
    if (!isEqual(newInputs[i10], lastInputs[i10])) {
      return false;
    }
  }
  return true;
}
function memoizeOne(resultFn, isEqual2) {
  if (isEqual2 === void 0) {
    isEqual2 = areInputsEqual;
  }
  var cache = null;
  function memoized() {
    var newArgs = [];
    for (var _i2 = 0; _i2 < arguments.length; _i2++) {
      newArgs[_i2] = arguments[_i2];
    }
    if (cache && cache.lastThis === this && isEqual2(newArgs, cache.lastArgs)) {
      return cache.lastResult;
    }
    var lastResult = resultFn.apply(this, newArgs);
    cache = {
      lastResult,
      lastArgs: newArgs,
      lastThis: this
    };
    return lastResult;
  }
  memoized.clear = function clear() {
    cache = null;
  };
  return memoized;
}
var safeIsNaN;
var init_memoize_one_esm = __esm({
  "../frontend/node_modules/.pnpm/memoize-one@6.0.0/node_modules/memoize-one/dist/memoize-one.esm.js"() {
    safeIsNaN = Number.isNaN || function ponyfill(value) {
      return typeof value === "number" && value !== value;
    };
  }
});

// ../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/constants/index.js
var constructFromSymbol2;
var init_constants2 = __esm({
  "../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/constants/index.js"() {
    constructFromSymbol2 = Symbol.for("constructDateFrom");
  }
});

// ../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/tzName/index.js
function tzName(timeZone, date, format = "long") {
  return new Intl.DateTimeFormat("en-US", {
    // Enforces engine to render the time. Without the option JavaScriptCore omits it.
    hour: "numeric",
    timeZone,
    timeZoneName: format
  }).format(date).split(/\s/g).slice(2).join(" ");
}
var init_tzName = __esm({
  "../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/tzName/index.js"() {
  }
});

// ../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/tzOffset/index.js
function tzOffset(timeZone, date) {
  try {
    const format = offsetFormatCache[timeZone] ||= new Intl.DateTimeFormat("en-US", {
      timeZone,
      timeZoneName: "longOffset"
    }).format;
    const offsetStr = format(date).split("GMT")[1];
    if (offsetStr in offsetCache) return offsetCache[offsetStr];
    return calcOffset(offsetStr, offsetStr.split(":"));
  } catch {
    if (timeZone in offsetCache) return offsetCache[timeZone];
    const captures = timeZone?.match(offsetRe);
    if (captures) return calcOffset(timeZone, captures.slice(1));
    return NaN;
  }
}
function calcOffset(cacheStr, values) {
  const hours = +(values[0] || 0);
  const minutes = +(values[1] || 0);
  const seconds = +(values[2] || 0) / 60;
  return offsetCache[cacheStr] = hours * 60 + minutes > 0 ? hours * 60 + minutes + seconds : hours * 60 - minutes - seconds;
}
var offsetFormatCache, offsetCache, offsetRe;
var init_tzOffset = __esm({
  "../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/tzOffset/index.js"() {
    offsetFormatCache = {};
    offsetCache = {};
    offsetRe = /([+-]\d\d):?(\d\d)?/;
  }
});

// ../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/date/mini.js
function syncToInternal(date) {
  date.internal.setTime(+date);
  date.internal.setUTCSeconds(date.internal.getUTCSeconds() - // Round after converting minutes to seconds to avoid fractional offset
  // precision errors from historical offsets.
  Math.round(-tzOffset(date.timeZone, date) * 60));
}
function syncFromInternal(date) {
  Date.prototype.setFullYear.call(date, date.internal.getUTCFullYear(), date.internal.getUTCMonth(), date.internal.getUTCDate());
  Date.prototype.setHours.call(date, date.internal.getUTCHours(), date.internal.getUTCMinutes(), date.internal.getUTCSeconds(), date.internal.getUTCMilliseconds());
  adjustToSystemTZ(date);
}
function adjustToSystemTZ(date, constructorArgs) {
  const expectedInternalTime = Array.isArray(constructorArgs) ? constructorArgsToInternalTime(constructorArgs) : +date.internal;
  const offsetWithSeconds = tzOffset(date.timeZone, date);
  const offset = offsetWithSeconds > 0 ? Math.floor(offsetWithSeconds) : Math.ceil(offsetWithSeconds);
  const prevHour = /* @__PURE__ */ new Date(+date);
  prevHour.setUTCHours(prevHour.getUTCHours() - 1);
  const systemOffset = -(/* @__PURE__ */ new Date(+date)).getTimezoneOffset();
  const prevHourSystemOffset = -(/* @__PURE__ */ new Date(+prevHour)).getTimezoneOffset();
  const systemDSTChange = systemOffset - prevHourSystemOffset;
  let systemOffsetForDiff = systemOffset;
  if (systemDSTChange && systemOffset !== offset) {
    const systemHour = Date.prototype.getHours.apply(date);
    const expectedHour = Array.isArray(constructorArgs) ? constructorArgs[3] || 0 : date.internal.getUTCHours();
    if (systemHour !== expectedHour) {
      const testDate = /* @__PURE__ */ new Date(+date);
      const testOffsetDiff = systemOffset - offset;
      if (testOffsetDiff) testDate.setUTCMinutes(testDate.getUTCMinutes() + testOffsetDiff);
      const testOffsetWithSeconds = tzOffset(date.timeZone, testDate);
      const testOffset = testOffsetWithSeconds > 0 ? Math.floor(testOffsetWithSeconds) : Math.ceil(testOffsetWithSeconds);
      if (testOffset === offset) systemOffsetForDiff = prevHourSystemOffset;
    }
  }
  const offsetDiff = systemOffsetForDiff - offset;
  if (offsetDiff)
    Date.prototype.setUTCMinutes.call(date, Date.prototype.getUTCMinutes.call(date) + offsetDiff);
  const systemDate = /* @__PURE__ */ new Date(+date);
  systemDate.setUTCSeconds(0);
  const systemSecondsOffset = systemOffset > 0 ? systemDate.getSeconds() : (systemDate.getSeconds() - 60) % 60;
  const secondsOffset = Math.round(-(tzOffset(date.timeZone, date) * 60)) % 60;
  if (secondsOffset || systemSecondsOffset)
    Date.prototype.setUTCSeconds.call(date, Date.prototype.getUTCSeconds.call(date) + secondsOffset + systemSecondsOffset);
  const postOffsetWithSeconds = tzOffset(date.timeZone, date);
  const postOffset = postOffsetWithSeconds > 0 ? Math.floor(postOffsetWithSeconds) : Math.ceil(postOffsetWithSeconds);
  const postSystemOffset = -(/* @__PURE__ */ new Date(+date)).getTimezoneOffset();
  const postOffsetDiff = postSystemOffset - postOffset;
  const offsetChanged = postOffset !== offset;
  const postDiff = postOffsetDiff - offsetDiff;
  const targetDSTShift = postOffset - offset;
  const postOffsetCandidate = expectedInternalTime - postOffset * 60 * 1e3;
  const normalizedTargetDSTGap = targetDSTShift > 0 && targetInternalTime(date) - expectedInternalTime === targetDSTShift * 60 * 1e3 && targetInternalTime(date, postOffsetCandidate) !== expectedInternalTime;
  if (offsetChanged && postDiff && !normalizedTargetDSTGap) {
    Date.prototype.setUTCMinutes.call(date, Date.prototype.getUTCMinutes.call(date) + postDiff);
    const newOffsetWithSeconds = tzOffset(date.timeZone, date);
    const newOffset = newOffsetWithSeconds > 0 ? Math.floor(newOffsetWithSeconds) : Math.ceil(newOffsetWithSeconds);
    const offsetChange = postOffset - newOffset;
    if (offsetChange && postDiff < 0) {
      Date.prototype.setUTCMinutes.call(date, Date.prototype.getUTCMinutes.call(date) + offsetChange);
    }
  }
  syncToInternal(date);
  const expectedTime = constructorArgs ? expectedInternalTime : expectedInternalTime + secondsOffset * 1e3;
  const drift = expectedTime - +date.internal;
  if (drift && Math.abs(drift) < 30 * 60 * 1e3) {
    Date.prototype.setTime.call(date, +date + drift);
    syncToInternal(date);
  }
}
function constructorArgsToInternalTime(args) {
  return Date.UTC(args[0], args.length > 1 ? args[1] : 0, args.length > 2 ? args[2] : 1, ...args.slice(3));
}
function targetInternalTime(date, time) {
  const internal = new Date(time ?? +date);
  internal.setUTCSeconds(internal.getUTCSeconds() - Math.round(-tzOffset(date.timeZone, internal) * 60));
  return +internal;
}
var TZDateMini, re;
var init_mini = __esm({
  "../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/date/mini.js"() {
    init_tzOffset();
    TZDateMini = class _TZDateMini extends Date {
      //#region static
      constructor(...args) {
        super();
        if (args.length > 1 && typeof args[args.length - 1] === "string") {
          this.timeZone = args.pop();
        }
        this.internal = /* @__PURE__ */ new Date();
        if (isNaN(tzOffset(this.timeZone, this))) {
          this.setTime(NaN);
        } else {
          if (!args.length) {
            this.setTime(Date.now());
          } else if (typeof args[0] === "number" && (args.length === 1 || args.length === 2 && typeof args[1] !== "number")) {
            this.setTime(args[0]);
          } else if (typeof args[0] === "string") {
            this.setTime(+new Date(args[0]));
          } else if (args[0] instanceof Date) {
            this.setTime(+args[0]);
          } else {
            this.setTime(+new Date(...args));
            adjustToSystemTZ(this, args);
          }
        }
      }
      static tz(tz, ...args) {
        return args.length ? new _TZDateMini(...args, tz) : new _TZDateMini(Date.now(), tz);
      }
      //#endregion
      //#region time zone
      withTimeZone(timeZone) {
        return new _TZDateMini(+this, timeZone);
      }
      getTimezoneOffset() {
        const offset = -tzOffset(this.timeZone, this);
        return offset > 0 ? Math.floor(offset) : Math.ceil(offset);
      }
      //#endregion
      //#region time
      setTime(_time) {
        Date.prototype.setTime.apply(this, arguments);
        syncToInternal(this);
        return +this;
      }
      //#endregion
      //#region date-fns integration
      [Symbol.for("constructDateFrom")](date) {
        return new _TZDateMini(+new Date(date), this.timeZone);
      }
      //#endregion
    };
    re = /^(get|set)(?!UTC)/;
    Object.getOwnPropertyNames(Date.prototype).forEach((method) => {
      if (!re.test(method)) return;
      const utcMethod = method.replace(re, "$1UTC");
      if (!TZDateMini.prototype[utcMethod]) return;
      if (method.startsWith("get")) {
        TZDateMini.prototype[method] = function() {
          return this.internal[utcMethod]();
        };
      } else {
        TZDateMini.prototype[method] = function() {
          Date.prototype[utcMethod].apply(this.internal, arguments);
          syncFromInternal(this);
          return +this;
        };
        TZDateMini.prototype[utcMethod] = function() {
          Date.prototype[utcMethod].apply(this, arguments);
          syncToInternal(this);
          return +this;
        };
      }
    });
  }
});

// ../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/date/index.js
var TZDate;
var init_date = __esm({
  "../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/date/index.js"() {
    init_tzName();
    init_mini();
    TZDate = class _TZDate extends TZDateMini {
      //#region static
      static tz(tz, ...args) {
        return args.length ? new _TZDate(...args, tz) : new _TZDate(Date.now(), tz);
      }
      //#endregion
      //#region representation
      toISOString() {
        const [sign, hours, minutes] = this.tzComponents();
        const tz = `${sign}${hours}:${minutes}`;
        return this.internal.toISOString().slice(0, -1) + tz;
      }
      toString() {
        return `${this.toDateString()} ${this.toTimeString()}`;
      }
      toDateString() {
        const [day, date, month, year] = this.internal.toUTCString().split(" ");
        return `${day?.slice(0, -1)} ${month} ${date} ${year}`;
      }
      toTimeString() {
        const time = this.internal.toUTCString().split(" ")[4];
        const [sign, hours, minutes] = this.tzComponents();
        return `${time} GMT${sign}${hours}${minutes} (${tzName(this.timeZone, this)})`;
      }
      toLocaleString(locales, options) {
        return Date.prototype.toLocaleString.call(this, locales, {
          ...options,
          timeZone: options?.timeZone || this.timeZone
        });
      }
      toLocaleDateString(locales, options) {
        return Date.prototype.toLocaleDateString.call(this, locales, {
          ...options,
          timeZone: options?.timeZone || this.timeZone
        });
      }
      toLocaleTimeString(locales, options) {
        return Date.prototype.toLocaleTimeString.call(this, locales, {
          ...options,
          timeZone: options?.timeZone || this.timeZone
        });
      }
      //#endregion
      //#region private
      tzComponents() {
        const offset = this.getTimezoneOffset();
        const sign = offset > 0 ? "-" : "+";
        const hours = String(Math.floor(Math.abs(offset) / 60)).padStart(2, "0");
        const minutes = String(Math.abs(offset) % 60).padStart(2, "0");
        return [sign, hours, minutes];
      }
      //#endregion
      withTimeZone(timeZone) {
        return new _TZDate(+this, timeZone);
      }
      //#region date-fns integration
      [Symbol.for("constructDateFrom")](date) {
        return new _TZDate(+new Date(date), this.timeZone);
      }
      //#endregion
    };
  }
});

// ../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/tz/index.js
var init_tz = __esm({
  "../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/tz/index.js"() {
    init_date();
  }
});

// ../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/tzScan/index.js
var init_tzScan = __esm({
  "../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/tzScan/index.js"() {
    init_tzOffset();
  }
});

// ../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/index.js
var init_tz2 = __esm({
  "../frontend/node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/index.js"() {
    init_constants2();
    init_date();
    init_mini();
    init_tz();
    init_tzOffset();
    init_tzScan();
    init_tzName();
  }
});

// frontend/src/data/frontend.ts
var init_frontend = __esm({
  "frontend/src/data/frontend.ts"() {
  }
});

// frontend/src/data/translation.ts
var init_translation = __esm({
  "frontend/src/data/translation.ts"() {
    init_frontend();
  }
});

// ../frontend/node_modules/.pnpm/@vvo+tzdb@6.204.0/node_modules/@vvo/tzdb/dist/index.js
var time_zones_names_default, timeZonesNames;
var init_dist = __esm({
  "../frontend/node_modules/.pnpm/@vvo+tzdb@6.204.0/node_modules/@vvo/tzdb/dist/index.js"() {
    time_zones_names_default = [
      "Africa/Abidjan",
      "Africa/Accra",
      "Africa/Addis_Ababa",
      "Africa/Algiers",
      "Africa/Asmara",
      "Africa/Bamako",
      "Africa/Bangui",
      "Africa/Banjul",
      "Africa/Bissau",
      "Africa/Blantyre",
      "Africa/Brazzaville",
      "Africa/Bujumbura",
      "Africa/Cairo",
      "Africa/Casablanca",
      "Africa/Ceuta",
      "Africa/Conakry",
      "Africa/Dakar",
      "Africa/Dar_es_Salaam",
      "Africa/Djibouti",
      "Africa/Douala",
      "Africa/El_Aaiun",
      "Africa/Freetown",
      "Africa/Gaborone",
      "Africa/Harare",
      "Africa/Johannesburg",
      "Africa/Juba",
      "Africa/Kampala",
      "Africa/Khartoum",
      "Africa/Kigali",
      "Africa/Kinshasa",
      "Africa/Lagos",
      "Africa/Libreville",
      "Africa/Lome",
      "Africa/Luanda",
      "Africa/Lubumbashi",
      "Africa/Lusaka",
      "Africa/Malabo",
      "Africa/Maputo",
      "Africa/Maseru",
      "Africa/Mbabane",
      "Africa/Mogadishu",
      "Africa/Monrovia",
      "Africa/Nairobi",
      "Africa/Ndjamena",
      "Africa/Niamey",
      "Africa/Nouakchott",
      "Africa/Ouagadougou",
      "Africa/Porto-Novo",
      "Africa/Sao_Tome",
      "Africa/Tripoli",
      "Africa/Tunis",
      "Africa/Windhoek",
      "America/Adak",
      "America/Anchorage",
      "America/Anguilla",
      "America/Antigua",
      "America/Araguaina",
      "America/Argentina/Buenos_Aires",
      "America/Argentina/Catamarca",
      "America/Argentina/Cordoba",
      "America/Argentina/Jujuy",
      "America/Argentina/La_Rioja",
      "America/Argentina/Mendoza",
      "America/Argentina/Rio_Gallegos",
      "America/Argentina/Salta",
      "America/Argentina/San_Juan",
      "America/Argentina/San_Luis",
      "America/Argentina/Tucuman",
      "America/Argentina/Ushuaia",
      "America/Aruba",
      "America/Asuncion",
      "America/Atikokan",
      "America/Bahia",
      "America/Bahia_Banderas",
      "America/Barbados",
      "America/Belem",
      "America/Belize",
      "America/Blanc-Sablon",
      "America/Boa_Vista",
      "America/Bogota",
      "America/Boise",
      "America/Cambridge_Bay",
      "America/Campo_Grande",
      "America/Cancun",
      "America/Caracas",
      "America/Cayenne",
      "America/Cayman",
      "America/Chicago",
      "America/Chihuahua",
      "America/Ciudad_Juarez",
      "America/Costa_Rica",
      "America/Coyhaique",
      "America/Creston",
      "America/Cuiaba",
      "America/Curacao",
      "America/Danmarkshavn",
      "America/Dawson",
      "America/Dawson_Creek",
      "America/Denver",
      "America/Detroit",
      "America/Dominica",
      "America/Edmonton",
      "America/Eirunepe",
      "America/El_Salvador",
      "America/Fort_Nelson",
      "America/Fortaleza",
      "America/Glace_Bay",
      "America/Goose_Bay",
      "America/Grand_Turk",
      "America/Grenada",
      "America/Guadeloupe",
      "America/Guatemala",
      "America/Guayaquil",
      "America/Guyana",
      "America/Halifax",
      "America/Havana",
      "America/Hermosillo",
      "America/Indiana/Indianapolis",
      "America/Indiana/Knox",
      "America/Indiana/Marengo",
      "America/Indiana/Petersburg",
      "America/Indiana/Tell_City",
      "America/Indiana/Vevay",
      "America/Indiana/Vincennes",
      "America/Indiana/Winamac",
      "America/Inuvik",
      "America/Iqaluit",
      "America/Jamaica",
      "America/Juneau",
      "America/Kentucky/Louisville",
      "America/Kentucky/Monticello",
      "America/Kralendijk",
      "America/La_Paz",
      "America/Lima",
      "America/Los_Angeles",
      "America/Lower_Princes",
      "America/Maceio",
      "America/Managua",
      "America/Manaus",
      "America/Marigot",
      "America/Martinique",
      "America/Matamoros",
      "America/Mazatlan",
      "America/Menominee",
      "America/Merida",
      "America/Metlakatla",
      "America/Mexico_City",
      "America/Miquelon",
      "America/Moncton",
      "America/Monterrey",
      "America/Montevideo",
      "America/Montserrat",
      "America/Nassau",
      "America/New_York",
      "America/Nome",
      "America/Noronha",
      "America/North_Dakota/Beulah",
      "America/North_Dakota/Center",
      "America/North_Dakota/New_Salem",
      "America/Nuuk",
      "America/Ojinaga",
      "America/Panama",
      "America/Paramaribo",
      "America/Phoenix",
      "America/Port-au-Prince",
      "America/Port_of_Spain",
      "America/Porto_Velho",
      "America/Puerto_Rico",
      "America/Punta_Arenas",
      "America/Rankin_Inlet",
      "America/Recife",
      "America/Regina",
      "America/Resolute",
      "America/Rio_Branco",
      "America/Santarem",
      "America/Santiago",
      "America/Santo_Domingo",
      "America/Sao_Paulo",
      "America/Scoresbysund",
      "America/Sitka",
      "America/St_Barthelemy",
      "America/St_Johns",
      "America/St_Kitts",
      "America/St_Lucia",
      "America/St_Thomas",
      "America/St_Vincent",
      "America/Swift_Current",
      "America/Tegucigalpa",
      "America/Thule",
      "America/Tijuana",
      "America/Toronto",
      "America/Tortola",
      "America/Vancouver",
      "America/Whitehorse",
      "America/Winnipeg",
      "America/Yakutat",
      "Antarctica/Casey",
      "Antarctica/Davis",
      "Antarctica/DumontDUrville",
      "Antarctica/Macquarie",
      "Antarctica/Mawson",
      "Antarctica/McMurdo",
      "Antarctica/Palmer",
      "Antarctica/Rothera",
      "Antarctica/Syowa",
      "Antarctica/Troll",
      "Antarctica/Vostok",
      "Arctic/Longyearbyen",
      "Asia/Aden",
      "Asia/Almaty",
      "Asia/Amman",
      "Asia/Anadyr",
      "Asia/Aqtau",
      "Asia/Aqtobe",
      "Asia/Ashgabat",
      "Asia/Atyrau",
      "Asia/Baghdad",
      "Asia/Bahrain",
      "Asia/Baku",
      "Asia/Bangkok",
      "Asia/Barnaul",
      "Asia/Beirut",
      "Asia/Bishkek",
      "Asia/Brunei",
      "Asia/Chita",
      "Asia/Colombo",
      "Asia/Damascus",
      "Asia/Dhaka",
      "Asia/Dili",
      "Asia/Dubai",
      "Asia/Dushanbe",
      "Asia/Famagusta",
      "Asia/Gaza",
      "Asia/Hebron",
      "Asia/Ho_Chi_Minh",
      "Asia/Hong_Kong",
      "Asia/Hovd",
      "Asia/Irkutsk",
      "Asia/Jakarta",
      "Asia/Jayapura",
      "Asia/Jerusalem",
      "Asia/Kabul",
      "Asia/Kamchatka",
      "Asia/Karachi",
      "Asia/Kathmandu",
      "Asia/Khandyga",
      "Asia/Kolkata",
      "Asia/Krasnoyarsk",
      "Asia/Kuala_Lumpur",
      "Asia/Kuching",
      "Asia/Kuwait",
      "Asia/Macau",
      "Asia/Magadan",
      "Asia/Makassar",
      "Asia/Manila",
      "Asia/Muscat",
      "Asia/Nicosia",
      "Asia/Novokuznetsk",
      "Asia/Novosibirsk",
      "Asia/Omsk",
      "Asia/Oral",
      "Asia/Phnom_Penh",
      "Asia/Pontianak",
      "Asia/Pyongyang",
      "Asia/Qatar",
      "Asia/Qostanay",
      "Asia/Qyzylorda",
      "Asia/Riyadh",
      "Asia/Sakhalin",
      "Asia/Samarkand",
      "Asia/Seoul",
      "Asia/Shanghai",
      "Asia/Singapore",
      "Asia/Srednekolymsk",
      "Asia/Taipei",
      "Asia/Tashkent",
      "Asia/Tbilisi",
      "Asia/Tehran",
      "Asia/Thimphu",
      "Asia/Tokyo",
      "Asia/Tomsk",
      "Asia/Ulaanbaatar",
      "Asia/Urumqi",
      "Asia/Ust-Nera",
      "Asia/Vientiane",
      "Asia/Vladivostok",
      "Asia/Yakutsk",
      "Asia/Yangon",
      "Asia/Yekaterinburg",
      "Asia/Yerevan",
      "Atlantic/Azores",
      "Atlantic/Bermuda",
      "Atlantic/Canary",
      "Atlantic/Cape_Verde",
      "Atlantic/Faroe",
      "Atlantic/Madeira",
      "Atlantic/Reykjavik",
      "Atlantic/South_Georgia",
      "Atlantic/St_Helena",
      "Atlantic/Stanley",
      "Australia/Adelaide",
      "Australia/Brisbane",
      "Australia/Broken_Hill",
      "Australia/Darwin",
      "Australia/Eucla",
      "Australia/Hobart",
      "Australia/Lindeman",
      "Australia/Lord_Howe",
      "Australia/Melbourne",
      "Australia/Perth",
      "Australia/Sydney",
      "Europe/Amsterdam",
      "Europe/Andorra",
      "Europe/Astrakhan",
      "Europe/Athens",
      "Europe/Belgrade",
      "Europe/Berlin",
      "Europe/Bratislava",
      "Europe/Brussels",
      "Europe/Bucharest",
      "Europe/Budapest",
      "Europe/Busingen",
      "Europe/Chisinau",
      "Europe/Copenhagen",
      "Europe/Dublin",
      "Europe/Gibraltar",
      "Europe/Guernsey",
      "Europe/Helsinki",
      "Europe/Isle_of_Man",
      "Europe/Istanbul",
      "Europe/Jersey",
      "Europe/Kaliningrad",
      "Europe/Kirov",
      "Europe/Kyiv",
      "Europe/Lisbon",
      "Europe/Ljubljana",
      "Europe/London",
      "Europe/Luxembourg",
      "Europe/Madrid",
      "Europe/Malta",
      "Europe/Mariehamn",
      "Europe/Minsk",
      "Europe/Monaco",
      "Europe/Moscow",
      "Europe/Oslo",
      "Europe/Paris",
      "Europe/Podgorica",
      "Europe/Prague",
      "Europe/Riga",
      "Europe/Rome",
      "Europe/Samara",
      "Europe/San_Marino",
      "Europe/Sarajevo",
      "Europe/Saratov",
      "Europe/Simferopol",
      "Europe/Skopje",
      "Europe/Sofia",
      "Europe/Stockholm",
      "Europe/Tallinn",
      "Europe/Tirane",
      "Europe/Ulyanovsk",
      "Europe/Vaduz",
      "Europe/Vatican",
      "Europe/Vienna",
      "Europe/Vilnius",
      "Europe/Volgograd",
      "Europe/Warsaw",
      "Europe/Zagreb",
      "Europe/Zurich",
      "Indian/Antananarivo",
      "Indian/Chagos",
      "Indian/Christmas",
      "Indian/Cocos",
      "Indian/Comoro",
      "Indian/Kerguelen",
      "Indian/Mahe",
      "Indian/Maldives",
      "Indian/Mauritius",
      "Indian/Mayotte",
      "Indian/Reunion",
      "Pacific/Apia",
      "Pacific/Auckland",
      "Pacific/Bougainville",
      "Pacific/Chatham",
      "Pacific/Chuuk",
      "Pacific/Easter",
      "Pacific/Efate",
      "Pacific/Fakaofo",
      "Pacific/Fiji",
      "Pacific/Funafuti",
      "Pacific/Galapagos",
      "Pacific/Gambier",
      "Pacific/Guadalcanal",
      "Pacific/Guam",
      "Pacific/Honolulu",
      "Pacific/Kanton",
      "Pacific/Kiritimati",
      "Pacific/Kosrae",
      "Pacific/Kwajalein",
      "Pacific/Majuro",
      "Pacific/Marquesas",
      "Pacific/Midway",
      "Pacific/Nauru",
      "Pacific/Niue",
      "Pacific/Norfolk",
      "Pacific/Noumea",
      "Pacific/Pago_Pago",
      "Pacific/Palau",
      "Pacific/Pitcairn",
      "Pacific/Pohnpei",
      "Pacific/Port_Moresby",
      "Pacific/Rarotonga",
      "Pacific/Saipan",
      "Pacific/Tahiti",
      "Pacific/Tarawa",
      "Pacific/Tongatapu",
      "Pacific/Wake",
      "Pacific/Wallis"
    ];
    timeZonesNames = time_zones_names_default;
  }
});

// frontend/src/common/datetime/resolve-time-zone.ts
var isKnownTimeZone, RESOLVED_TIME_ZONE;
var init_resolve_time_zone = __esm({
  "frontend/src/common/datetime/resolve-time-zone.ts"() {
    init_dist();
    init_translation();
    isKnownTimeZone = (zone) => !!zone && (zone === "UTC" || zone === "Etc/UTC" || timeZonesNames.includes(zone));
    RESOLVED_TIME_ZONE = [
      globalThis.__haNativeTimeZone,
      Intl.DateTimeFormat?.().resolvedOptions?.().timeZone
    ].find(isKnownTimeZone);
  }
});

// frontend/src/common/datetime/calc_date.ts
var calcZonedDate, calcDate;
var init_calc_date = __esm({
  "frontend/src/common/datetime/calc_date.ts"() {
    init_tz2();
    init_translation();
    init_resolve_time_zone();
    calcZonedDate = (date, tz, fn5, options) => {
      const tzDate = new TZDate(date, tz);
      const fnResult = fn5(tzDate, options);
      if (fnResult instanceof Date) {
        return new Date(fnResult.getTime());
      }
      return fnResult;
    };
    calcDate = (date, fn5, locale, config, options) => locale.time_zone === "server" /* server */ ? calcZonedDate(date, config.time_zone, fn5, options) : fn5(date, options);
  }
});

// ../frontend/node_modules/.pnpm/weekstart@2.0.0/node_modules/weekstart/dist/es-module/api.js
function getWeekStartByRegion(regionCode, regionDayMap2) {
  var code = regionDayMap2[typeof regionCode === "string" ? regionCode.toUpperCase() : regionCode];
  return typeof code === "number" ? code : 1;
}
function getWeekStartByLocale(locale, langRegionMap2, regionDayMap2) {
  if (locale) {
    var data = locale.toLowerCase().split(/[-_]/);
    var langTag = data[0];
    var language = langTag;
    var country;
    if (data[1] && data[1].length === 4) {
      language += "_" + data[1];
      country = data[2];
    } else {
      country = data[1];
    }
    if (!country) {
      country = langRegionMap2[language] || langRegionMap2[langTag];
    }
    if (country) {
      return getWeekStartByRegion(country.match(/^\d+$/) ? Number(country) : country, regionDayMap2);
    }
  }
  return 1;
}
var init_api = __esm({
  "../frontend/node_modules/.pnpm/weekstart@2.0.0/node_modules/weekstart/dist/es-module/api.js"() {
  }
});

// ../frontend/node_modules/.pnpm/weekstart@2.0.0/node_modules/weekstart/dist/es-module/langRegionMap.js
var langRegionMap, langRegionMap_default;
var init_langRegionMap = __esm({
  "../frontend/node_modules/.pnpm/weekstart@2.0.0/node_modules/weekstart/dist/es-module/langRegionMap.js"() {
    langRegionMap = {
      en: "US",
      hi: "IN",
      deva: "IN",
      te: "IN",
      mr: "IN",
      ta: "IN",
      gu: "IN",
      kn: "IN",
      or: "IN",
      ml: "IN",
      pa: "IN",
      bho: "IN",
      awa: "IN",
      as: "IN",
      mwr: "IN",
      mai: "IN",
      mag: "IN",
      bgc: "IN",
      hne: "IN",
      dcc: "IN",
      bn: "BD",
      beng: "BD",
      rkt: "BD",
      dz: "BT",
      tibt: "BT",
      tn: "BW",
      am: "ET",
      ethi: "ET",
      om: "ET",
      quc: "GT",
      id: "ID",
      jv: "ID",
      su: "ID",
      mad: "ID",
      ms_arab: "ID",
      he: "IL",
      hebr: "IL",
      jam: "JM",
      ja: "JP",
      jpan: "JP",
      km: "KH",
      khmr: "KH",
      ko: "KR",
      kore: "KR",
      lo: "LA",
      laoo: "LA",
      mh: "MH",
      my: "MM",
      mymr: "MM",
      mt: "MT",
      ne: "NP",
      fil: "PH",
      ceb: "PH",
      ilo: "PH",
      ur: "PK",
      pa_arab: "PK",
      lah: "PK",
      ps: "PK",
      sd: "PK",
      skr: "PK",
      gn: "PY",
      th: "TH",
      thai: "TH",
      tts: "TH",
      zh_hant: "TW",
      hant: "TW",
      sm: "WS",
      zu: "ZA",
      sn: "ZW",
      arq: "DZ",
      ar: "EG",
      arab: "EG",
      arz: "EG",
      fa: "IR",
      az_arab: "IR",
      dv: "MV",
      thaa: "MV"
    };
    langRegionMap_default = langRegionMap;
  }
});

// ../frontend/node_modules/.pnpm/weekstart@2.0.0/node_modules/weekstart/dist/es-module/regionDayMap.js
var regionDayMap, regionDayMap_default;
var init_regionDayMap = __esm({
  "../frontend/node_modules/.pnpm/weekstart@2.0.0/node_modules/weekstart/dist/es-module/regionDayMap.js"() {
    regionDayMap = {
      AG: 0,
      ATG: 0,
      28: 0,
      AS: 0,
      ASM: 0,
      16: 0,
      BD: 0,
      BGD: 0,
      50: 0,
      BR: 0,
      BRA: 0,
      76: 0,
      BS: 0,
      BHS: 0,
      44: 0,
      BT: 0,
      BTN: 0,
      64: 0,
      BW: 0,
      BWA: 0,
      72: 0,
      BZ: 0,
      BLZ: 0,
      84: 0,
      CA: 0,
      CAN: 0,
      124: 0,
      CO: 0,
      COL: 0,
      170: 0,
      DM: 0,
      DMA: 0,
      212: 0,
      DO: 0,
      DOM: 0,
      214: 0,
      ET: 0,
      ETH: 0,
      231: 0,
      GT: 0,
      GTM: 0,
      320: 0,
      GU: 0,
      GUM: 0,
      316: 0,
      HK: 0,
      HKG: 0,
      344: 0,
      HN: 0,
      HND: 0,
      340: 0,
      ID: 0,
      IDN: 0,
      360: 0,
      IL: 0,
      ISR: 0,
      376: 0,
      IN: 0,
      IND: 0,
      356: 0,
      JM: 0,
      JAM: 0,
      388: 0,
      JP: 0,
      JPN: 0,
      392: 0,
      KE: 0,
      KEN: 0,
      404: 0,
      KH: 0,
      KHM: 0,
      116: 0,
      KR: 0,
      KOR: 0,
      410: 0,
      LA: 0,
      LA0: 0,
      418: 0,
      MH: 0,
      MHL: 0,
      584: 0,
      MM: 0,
      MMR: 0,
      104: 0,
      MO: 0,
      MAC: 0,
      446: 0,
      MT: 0,
      MLT: 0,
      470: 0,
      MX: 0,
      MEX: 0,
      484: 0,
      MZ: 0,
      MOZ: 0,
      508: 0,
      NI: 0,
      NIC: 0,
      558: 0,
      NP: 0,
      NPL: 0,
      524: 0,
      PA: 0,
      PAN: 0,
      591: 0,
      PE: 0,
      PER: 0,
      604: 0,
      PH: 0,
      PHL: 0,
      608: 0,
      PK: 0,
      PAK: 0,
      586: 0,
      PR: 0,
      PRI: 0,
      630: 0,
      PT: 0,
      PRT: 0,
      620: 0,
      PY: 0,
      PRY: 0,
      600: 0,
      SA: 0,
      SAU: 0,
      682: 0,
      SG: 0,
      SGP: 0,
      702: 0,
      SV: 0,
      SLV: 0,
      222: 0,
      TH: 0,
      THA: 0,
      764: 0,
      TT: 0,
      TTO: 0,
      780: 0,
      TW: 0,
      TWN: 0,
      158: 0,
      UM: 0,
      UMI: 0,
      581: 0,
      US: 0,
      USA: 0,
      840: 0,
      VE: 0,
      VEN: 0,
      862: 0,
      VI: 0,
      VIR: 0,
      850: 0,
      WS: 0,
      WSM: 0,
      882: 0,
      YE: 0,
      YEM: 0,
      887: 0,
      ZA: 0,
      ZAF: 0,
      710: 0,
      ZW: 0,
      ZWE: 0,
      716: 0,
      AE: 6,
      ARE: 6,
      784: 6,
      AF: 6,
      AFG: 6,
      4: 6,
      BH: 6,
      BHR: 6,
      48: 6,
      DJ: 6,
      DJI: 6,
      262: 6,
      DZ: 6,
      DZA: 6,
      12: 6,
      EG: 6,
      EGY: 6,
      818: 6,
      IQ: 6,
      IRQ: 6,
      368: 6,
      IR: 6,
      IRN: 6,
      364: 6,
      JO: 6,
      JOR: 6,
      400: 6,
      KW: 6,
      KWT: 6,
      414: 6,
      LY: 6,
      LBY: 6,
      434: 6,
      OM: 6,
      OMN: 6,
      512: 6,
      QA: 6,
      QAT: 6,
      634: 6,
      SD: 6,
      SDN: 6,
      729: 6,
      SY: 6,
      SYR: 6,
      760: 6,
      MV: 5,
      MDV: 5,
      462: 5
    };
    regionDayMap_default = regionDayMap;
  }
});

// ../frontend/node_modules/.pnpm/weekstart@2.0.0/node_modules/weekstart/dist/es-module/main.js
function getWeekStartByLocale$1(locale) {
  return getWeekStartByLocale(locale, langRegionMap_default, regionDayMap_default);
}
var init_main = __esm({
  "../frontend/node_modules/.pnpm/weekstart@2.0.0/node_modules/weekstart/dist/es-module/main.js"() {
    init_api();
    init_langRegionMap();
    init_regionDayMap();
  }
});

// frontend/src/common/datetime/weekday.ts
var WEEKDAYS_LONG;
var init_weekday = __esm({
  "frontend/src/common/datetime/weekday.ts"() {
    WEEKDAYS_LONG = [
      "sunday",
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday"
    ];
  }
});

// frontend/src/common/datetime/first_weekday.ts
var firstWeekdayIndex;
var init_first_weekday = __esm({
  "frontend/src/common/datetime/first_weekday.ts"() {
    init_main();
    init_translation();
    init_weekday();
    firstWeekdayIndex = (locale) => {
      if (locale.first_weekday === "language" /* language */) {
        if ("weekInfo" in Intl.Locale.prototype) {
          return new Intl.Locale(locale.language).weekInfo.firstDay % 7;
        }
        return getWeekStartByLocale$1(locale.language) % 7;
      }
      return WEEKDAYS_LONG.includes(locale.first_weekday) ? WEEKDAYS_LONG.indexOf(locale.first_weekday) : 1;
    };
  }
});

// ../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/context-request-event.js
var s6;
var init_context_request_event = __esm({
  "../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/context-request-event.js"() {
    s6 = class extends Event {
      constructor(s9, t8, e14, o10) {
        super("context-request", { bubbles: true, composed: true }), this.context = s9, this.contextTarget = t8, this.callback = e14, this.subscribe = o10 ?? false;
      }
    };
  }
});

// ../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/create-context.js
function n8(n9) {
  return n9;
}
var init_create_context = __esm({
  "../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/create-context.js"() {
  }
});

// ../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/controllers/context-consumer.js
var init_context_consumer = __esm({
  "../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/controllers/context-consumer.js"() {
    init_context_request_event();
  }
});

// ../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/value-notifier.js
var init_value_notifier = __esm({
  "../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/value-notifier.js"() {
  }
});

// ../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/controllers/context-provider.js
var init_context_provider = __esm({
  "../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/controllers/context-provider.js"() {
    init_context_request_event();
    init_value_notifier();
  }
});

// ../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/context-root.js
var init_context_root = __esm({
  "../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/context-root.js"() {
    init_context_request_event();
  }
});

// ../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/decorators/provide.js
var init_provide = __esm({
  "../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/decorators/provide.js"() {
    init_context_provider();
  }
});

// ../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/decorators/consume.js
var init_consume = __esm({
  "../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/lib/decorators/consume.js"() {
    init_context_consumer();
  }
});

// ../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/index.js
var init_context = __esm({
  "../frontend/node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/index.js"() {
    init_context_request_event();
    init_create_context();
    init_context_consumer();
    init_context_provider();
    init_context_root();
    init_provide();
    init_consume();
  }
});

// frontend/src/common/decorators/consume.ts
var ContextSubscriptionController, consumeImpl, consume;
var init_consume2 = __esm({
  "frontend/src/common/decorators/consume.ts"() {
    init_context();
    ContextSubscriptionController = class {
      constructor(_host, _context, _assign, _subscribe = true) {
        this._host = _host;
        this._context = _context;
        this._assign = _assign;
        this._subscribe = _subscribe;
        // Class field arrow function so the identity is stable per instance, which the
        // provider's subscription bookkeeping and `ContextRoot` deduping rely on.
        this._callback = (value, unsubscribe) => {
          if (this._unsubscribe && this._unsubscribe !== unsubscribe) {
            this._unsubscribe();
          }
          if (!this._subscribe) {
            unsubscribe?.();
            this._unsubscribe = void 0;
          } else {
            this._unsubscribe = unsubscribe;
          }
          this._assign(value);
        };
        this._host.addController(this);
      }
      hostConnected() {
        this._host.dispatchEvent(
          new s6(
            this._context,
            this._host,
            this._callback,
            this._subscribe
          )
        );
      }
      hostDisconnected() {
        this._unsubscribe?.();
        this._unsubscribe = void 0;
      }
    };
    consumeImpl = ({
      context,
      subscribe = false
    }) => (proto, propertyKey) => {
      if (typeof propertyKey === "object") {
        throw new Error("This decorator does not support this compilation type.");
      }
      proto.constructor.addInitializer(
        (host) => {
          new ContextSubscriptionController(
            host,
            context,
            (value) => {
              host[propertyKey] = value;
            },
            subscribe
          );
        }
      );
    };
    consume = consumeImpl;
  }
});

// frontend/src/common/dom/fire_event.ts
var fireEvent;
var init_fire_event = __esm({
  "frontend/src/common/dom/fire_event.ts"() {
    fireEvent = (node, type2, detail, options) => {
      options = options || {};
      detail = detail === null || detail === void 0 ? {} : detail;
      const event = new Event(type2, {
        bubbles: options.bubbles === void 0 ? true : options.bubbles,
        cancelable: Boolean(options.cancelable),
        composed: options.composed === void 0 ? true : options.composed
      });
      event.detail = detail;
      node.dispatchEvent(event);
      return event;
    };
  }
});

// frontend/src/data/context/index.ts
var registriesContext, statesContext, servicesContext, internationalizationContext, apiContext, connectionContext, uiContext, configContext, formattersContext, entitiesContext, devicesContext, areasContext, floorsContext, narrowViewportContext, reducedMotionContext, brandsAccessTokenContext, labelsContext, fullEntitiesContext, configEntriesContext, manifestsContext, triggerDescriptionsContext, conditionDescriptionsContext, connectionSingleContext, localizeContext, localeContext, configSingleContext, themesContext, selectedThemeContext, userContext, userDataContext, panelsContext, authContext, relatedContext;
var init_context2 = __esm({
  "frontend/src/data/context/index.ts"() {
    init_context();
    init_fire_event();
    registriesContext = n8("hassRegistries");
    statesContext = n8("states");
    servicesContext = n8("services");
    internationalizationContext = n8("hassInternationalization");
    apiContext = n8("hassApi");
    connectionContext = n8("hassConnection");
    uiContext = n8("hassUi");
    configContext = n8("hassConfig");
    formattersContext = n8("hassFormatters");
    entitiesContext = n8("entities");
    devicesContext = n8("devices");
    areasContext = n8("areas");
    floorsContext = n8("floors");
    narrowViewportContext = n8("narrowViewport");
    reducedMotionContext = n8("reducedMotion");
    brandsAccessTokenContext = n8(
      "brandsAccessToken"
    );
    labelsContext = n8("labels");
    fullEntitiesContext = n8("extendedEntities");
    configEntriesContext = n8("configEntries");
    manifestsContext = n8("manifests");
    triggerDescriptionsContext = n8(
      "triggerDescriptions"
    );
    conditionDescriptionsContext = n8("conditionDescriptions");
    connectionSingleContext = n8("connection");
    localizeContext = n8("localize");
    localeContext = n8("locale");
    configSingleContext = n8("config");
    themesContext = n8("themes");
    selectedThemeContext = n8("selectedTheme");
    userContext = n8("user");
    userDataContext = n8("userData");
    panelsContext = n8("panels");
    authContext = n8("auth");
    relatedContext = n8(
      "related"
    );
  }
});

// frontend/src/common/array/ensure-array.ts
var init_ensure_array = __esm({
  "frontend/src/common/array/ensure-array.ts"() {
  }
});

// frontend/src/common/decorators/transform.ts
function transform(config) {
  return (proto, propertyKey) => {
    if (typeof propertyKey === "object") {
      throw new Error("This decorator does not support this compilation type.");
    }
    const key = String(propertyKey);
    const el = proto;
    if (!el._transformers) {
      el._transformers = /* @__PURE__ */ new Map();
      el._watching = /* @__PURE__ */ new Map();
      const userWillUpdate = el.willUpdate;
      el.willUpdate = function(changedProperties) {
        userWillUpdate.call(this, changedProperties);
        const keys = /* @__PURE__ */ new Set();
        changedProperties.forEach((_v, k5) => {
          const watchers = this._watching;
          const ks = watchers.get(k5);
          if (ks !== void 0) {
            ks.forEach((wk) => keys.add(wk));
          }
        });
        keys.forEach((k5) => {
          this[k5] = this[`__original_${String(k5)}`];
        });
      };
    } else if (!el.hasOwnProperty("_transformers")) {
      const tranformers = el._transformers;
      el._transformers = /* @__PURE__ */ new Map();
      tranformers.forEach(
        (v4, k5) => el._transformers.set(k5, v4)
      );
    }
    el._transformers.set(propertyKey, config.transformer);
    if (config.watch) {
      config.watch.forEach((k5) => {
        let curWatch = el._watching.get(k5);
        if (!curWatch) {
          curWatch = /* @__PURE__ */ new Set();
          el._watching.set(k5, curWatch);
        }
        curWatch.add(propertyKey);
      });
    }
    const descriptor = Object.getOwnPropertyDescriptor(proto, propertyKey);
    let newDescriptor;
    if (descriptor === void 0) {
      newDescriptor = {
        get() {
          return this[`__transform_${key}`];
        },
        set(value) {
          const oldValue = this[`__transform_${key}`];
          const trnsformr = this._transformers.get(key);
          if (trnsformr) {
            this[`__transform_${key}`] = trnsformr.call(this, value);
          } else {
            this[`__transform_${key}`] = value;
          }
          this[`__original_${key}`] = value;
          this.requestUpdate(key, oldValue);
        },
        configurable: true,
        enumerable: true
      };
    } else {
      const oldSetter = descriptor.set;
      newDescriptor = {
        ...descriptor,
        set(value) {
          const oldValue = this[`__transform_${key}`];
          const trnsformr = this._transformers.get(key);
          if (trnsformr) {
            this[`__transform_${key}`] = trnsformr.call(this, value);
          } else {
            this[`__transform_${key}`] = value;
          }
          this[`__original_${key}`] = value;
          this.requestUpdate(key, oldValue);
          oldSetter?.call(this, value);
        }
      };
    }
    Object.defineProperty(proto, propertyKey, newDescriptor);
  };
}
var init_transform = __esm({
  "frontend/src/common/decorators/transform.ts"() {
  }
});

// frontend/src/common/decorators/consume-context-entry.ts
var resolveAtPath, subscribeContext, composeDecorator, consumeEntityState;
var init_consume_context_entry = __esm({
  "frontend/src/common/decorators/consume-context-entry.ts"() {
    init_context2();
    init_ensure_array();
    init_consume2();
    init_transform();
    resolveAtPath = (host, path) => {
      let cur = host;
      for (const seg of path) {
        if (cur == null) return void 0;
        cur = cur[seg];
      }
      return cur;
    };
    subscribeContext = (context) => consume({ context, subscribe: true });
    composeDecorator = (context, watchKey, select) => {
      const transformDec = transform({
        transformer: function(value) {
          return select.call(this, value);
        },
        watch: watchKey ? [watchKey] : []
      });
      const consumeDec = subscribeContext(context);
      return (proto, propertyKey) => {
        transformDec(proto, propertyKey);
        consumeDec(proto, propertyKey);
      };
    };
    consumeEntityState = (config) => composeDecorator(
      statesContext,
      config.entityIdPath[0],
      function(states) {
        const id = resolveAtPath(this, config.entityIdPath);
        return typeof id === "string" ? states?.[id] : void 0;
      }
    );
  }
});

// ../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/errors.js
var init_errors = __esm({
  "../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/errors.js"() {
  }
});

// ../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/socket.js
var init_socket = __esm({
  "../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/socket.js"() {
  }
});

// ../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/connection.js
var init_connection = __esm({
  "../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/connection.js"() {
  }
});

// ../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/auth.js
var init_auth = __esm({
  "../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/auth.js"() {
  }
});

// ../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/store.js
var init_store = __esm({
  "../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/store.js"() {
  }
});

// ../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/collection.js
var init_collection = __esm({
  "../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/collection.js"() {
  }
});

// ../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/commands.js
var init_commands = __esm({
  "../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/commands.js"() {
  }
});

// ../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/config.js
var STATE_NOT_RUNNING;
var init_config = __esm({
  "../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/config.js"() {
    STATE_NOT_RUNNING = "NOT_RUNNING";
  }
});

// ../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/services.js
var init_services = __esm({
  "../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/services.js"() {
  }
});

// ../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/states.js
var init_states = __esm({
  "../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/states.js"() {
  }
});

// ../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/types.js
var init_types = __esm({
  "../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/types.js"() {
  }
});

// ../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/index.js
var init_dist2 = __esm({
  "../frontend/node_modules/.pnpm/home-assistant-js-websocket@9.9.0/node_modules/home-assistant-js-websocket/dist/index.js"() {
    init_auth();
    init_collection();
    init_connection();
    init_config();
    init_services();
    init_states();
    init_errors();
    init_socket();
    init_types();
    init_commands();
    init_store();
  }
});

// frontend/src/data/ws-themes.ts
var getThemeVariables, themeDefinesColor, themeDefinesPrimaryPalette;
var init_ws_themes = __esm({
  "frontend/src/data/ws-themes.ts"() {
    getThemeVariables = (theme, darkMode) => {
      const { modes: modes2, ...baseVariables } = theme;
      return {
        ...baseVariables,
        ...darkMode ? modes2?.dark : modes2?.light
      };
    };
    themeDefinesColor = (themeVariables, color) => {
      if (color === "accent") {
        return "accent-color" in themeVariables;
      }
      return "primary-color" in themeVariables || themeDefinesPrimaryPalette(themeVariables);
    };
    themeDefinesPrimaryPalette = (themeVariables) => Object.keys(themeVariables).some(
      (key) => key.startsWith("ha-color-primary-")
    );
  }
});

// frontend/src/common/style/derived-css-vars.ts
var _extractCssVars, extractVarFromBase, extractVar, extractVars, extractDerivedVars;
var init_derived_css_vars = __esm({
  "frontend/src/common/style/derived-css-vars.ts"() {
    _extractCssVars = (cssString, condition = () => true) => {
      const variables = {};
      cssString.split(";").forEach((rawLine) => {
        const line = rawLine.substring(rawLine.indexOf("--")).trim();
        if (line.startsWith("--") && condition(line)) {
          const [name, value] = line.split(":").map((part) => part.replaceAll("}", "").trim());
          variables[name.substring(2, name.length)] = value;
        }
      });
      return variables;
    };
    extractVarFromBase = (varName, baseVars) => {
      const value = baseVars[varName];
      if (value && value.startsWith("var(")) {
        const baseVarName = value.substring(6, value.length - 1).trim();
        return extractVarFromBase(baseVarName, baseVars);
      }
      return value;
    };
    extractVar = (css2, varName, baseVars) => {
      const cssString = css2.toString();
      const search = `--${varName}:`;
      const startIndex = cssString.indexOf(search);
      if (startIndex === -1) {
        return "";
      }
      const endIndex = cssString.indexOf(";", startIndex + search.length);
      const value = cssString.substring(startIndex + search.length, endIndex).replaceAll("}", "").trim();
      if (baseVars && value.startsWith("var(")) {
        const baseVarName = value.substring(6, value.length - 1).trim();
        return extractVarFromBase(baseVarName, baseVars) || value;
      }
      return value;
    };
    extractVars = (css2) => {
      const cssString = css2.toString();
      return _extractCssVars(cssString);
    };
    extractDerivedVars = (css2) => {
      const cssString = css2.toString();
      if (!cssString.includes("var(")) {
        return {};
      }
      return _extractCssVars(cssString, (line) => line.includes("var("));
    };
  }
});

// frontend/src/resources/theme/color/core.globals.ts
var coreColorStyles, coreColorVariables;
var init_core_globals = __esm({
  "frontend/src/resources/theme/color/core.globals.ts"() {
    init_lit();
    init_derived_css_vars();
    coreColorStyles = i5`
  html {
    /* pure */
    --ha-color-black: #000000;
    --ha-color-white: #ffffff;

    /* primary */
    --ha-color-primary-05: #001721;
    --ha-color-primary-10: #002e3e;
    --ha-color-primary-20: #004156;
    --ha-color-primary-30: #006787;
    --ha-color-primary-40: #009ac7;
    --ha-color-primary-50: #18bcf2;
    --ha-color-primary-60: #37c8fd;
    --ha-color-primary-70: #7bd4fb;
    --ha-color-primary-80: #b9e6fc;
    --ha-color-primary-90: #dff3fc;
    --ha-color-primary-95: #eff9fe;

    /* neutral */
    --ha-color-neutral-05: #141414;
    --ha-color-neutral-10: #202020;
    --ha-color-neutral-20: #363636;
    --ha-color-neutral-30: #4a4a4a;
    --ha-color-neutral-40: #5e5e5e;
    --ha-color-neutral-50: #7a7a7a;
    --ha-color-neutral-60: #989898;
    --ha-color-neutral-70: #b1b1b1;
    --ha-color-neutral-80: #cccccc;
    --ha-color-neutral-90: #e6e6e6;
    --ha-color-neutral-95: #f3f3f3;

    /* orange */
    --ha-color-orange-05: #280700;
    --ha-color-orange-10: #3b0f00;
    --ha-color-orange-20: #5e1c00;
    --ha-color-orange-30: #7e2900;
    --ha-color-orange-40: #9d3800;
    --ha-color-orange-50: #c94e00;
    --ha-color-orange-60: #f36d00;
    --ha-color-orange-70: #ff9342;
    --ha-color-orange-80: #ffbb89;
    --ha-color-orange-90: #ffe0c8;
    --ha-color-orange-95: #fff0e4;

    /* red */
    --ha-color-red-05: #2a040b;
    --ha-color-red-10: #3e0913;
    --ha-color-red-20: #631323;
    --ha-color-red-30: #8a132c;
    --ha-color-red-40: #b30532;
    --ha-color-red-50: #dc3146;
    --ha-color-red-60: #f3676c;
    --ha-color-red-70: #fd8f90;
    --ha-color-red-80: #ffb8b6;
    --ha-color-red-90: #ffdedc;
    --ha-color-red-95: #fff0ef;

    /* green */
    --ha-color-green-05: #031608;
    --ha-color-green-10: #052310;
    --ha-color-green-20: #0a3a1d;
    --ha-color-green-30: #0a5027;
    --ha-color-green-40: #036730;
    --ha-color-green-50: #00883c;
    --ha-color-green-60: #00ac49;
    --ha-color-green-70: #5dc36f;
    --ha-color-green-80: #93da98;
    --ha-color-green-90: #c2f2c1;
    --ha-color-green-95: #e3f9e3;
  }
`;
    coreColorVariables = extractVars(coreColorStyles);
  }
});

// frontend/src/resources/theme/color/color.globals.ts
var colorStyles, darkColorStyles, DefaultPrimaryColor, DefaultAccentColor;
var init_color_globals = __esm({
  "frontend/src/resources/theme/color/color.globals.ts"() {
    init_lit();
    init_derived_css_vars();
    init_core_globals();
    colorStyles = i5`
  html {
    /* text */
    --primary-text-color: var(--ha-color-text-primary);
    --secondary-text-color: var(--ha-color-text-secondary);
    --text-primary-color: #ffffff;
    --text-light-primary-color: #212121;
    --disabled-text-color: #bdbdbd;

    /* main interface colors */
    --primary-color: var(--ha-color-primary-40);
    --dark-primary-color: #0288d1;
    --darker-primary-color: #016194;
    --light-primary-color: #b3e5fc;
    --accent-color: #ff9800;
    --divider-color: rgba(0, 0, 0, 0.12);
    --outline-color: rgba(0, 0, 0, 0.12);
    --outline-hover-color: rgba(0, 0, 0, 0.24);
    --shadow-color: rgba(0, 0, 0, 0.16);

    /* rgb */
    --rgb-primary-color: 0, 154, 199;
    --rgb-accent-color: 255, 152, 0;
    --rgb-primary-text-color: 33, 33, 33;
    --rgb-secondary-text-color: 114, 114, 114;
    --rgb-text-primary-color: 255, 255, 255;
    --rgb-card-background-color: 255, 255, 255;

    --rgb-warning-color: 255, 166, 0;
    --rgb-error-color: 219, 68, 55;
    --rgb-success-color: 67, 160, 71;
    --rgb-info-color: 3, 155, 229;

    --scrollbar-thumb-color: rgb(194, 194, 194);

    --error-color: #db4437;
    --warning-color: #ffa600;
    --success-color: #43a047;
    --info-color: #039be5;

    /* backgrounds */
    --card-background-color: #ffffff;
    --primary-background-color: #fafafa;
    --secondary-background-color: #e5e5e5;
    --clear-background-color: #ffffff;

    /* for label-badge */
    --label-badge-grey: #9e9e9e;

    /* states icon */
    --state-icon-color: #44739e;
    /* an error state is anything that would be considered an error */
    /* --state-icon-error-color: #db4437; derived from error-color */

    /* energy */
    --energy-grid-consumption-color: #488fc2;
    --energy-grid-return-color: #8353d1;
    --energy-solar-color: #ff9800;
    --energy-non-fossil-color: #0f9d58;
    --energy-battery-out-color: #4db6ac;
    --energy-battery-in-color: #f06292;
    --energy-gas-color: #8e021b;
    --energy-water-color: #00bcd4;

    /* color */
    --disabled-color: #bdbdbd;
    --red-color: #f44336;
    --pink-color: #e91e63;
    --purple-color: #926bc7;
    --deep-purple-color: #6e41ab;
    --indigo-color: #3f51b5;
    --blue-color: #2196f3;
    --light-blue-color: #03a9f4;
    --cyan-color: #00bcd4;
    --teal-color: #009688;
    --green-color: #4caf50;
    --light-green-color: #8bc34a;
    --lime-color: #cddc39;
    --yellow-color: #ffeb3b;
    --amber-color: #ffc107;
    --orange-color: #ff9800;
    --deep-orange-color: #ff6f22;
    --brown-color: #795548;
    --light-grey-color: #bdbdbd;
    --grey-color: #9e9e9e;
    --dark-grey-color: #606060;
    --blue-grey-color: #607d8b;
    --black-color: #000000;
    --white-color: #ffffff;

    /* colors - used for graphs, calendars, maps, etc */
    --color-1: #4269d0;
    --color-2: #f4bd4a;
    --color-3: #ff725c;
    --color-4: #6cc5b0;
    --color-5: #a463f2;
    --color-6: #ff8ab7;
    --color-7: #9c6b4e;
    --color-8: #97bbf5;
    --color-9: #01ab63;
    --color-10: #094bad;
    --color-11: #c99000;
    --color-12: #d84f3e;
    --color-13: #49a28f;
    --color-14: #048732;
    --color-15: #d96895;
    --color-16: #8043ce;
    --color-17: #7599d1;
    --color-18: #7a4c31;
    --color-19: #6989f4;
    --color-20: #ffd444;
    --color-21: #ff957c;
    --color-22: #8fe9d3;
    --color-23: #62cc71;
    --color-24: #ffadda;
    --color-25: #c884ff;
    --color-26: #badeff;
    --color-27: #bf8b6d;
    --color-28: #927acc;
    --color-29: #97ee3f;
    --color-30: #bf3947;
    --color-31: #9f5b00;
    --color-32: #f48758;
    --color-33: #8caed6;
    --color-34: #f2b94f;
    --color-35: #eff26e;
    --color-36: #e43872;
    --color-37: #d9b100;
    --color-38: #9d7a00;
    --color-39: #698cff;
    --color-40: #00d27e;
    --color-41: #d06800;
    --color-42: #009f82;
    --color-43: #c49200;
    --color-44: #cbe8ff;
    --color-45: #fecddf;
    --color-46: #c27eb6;
    --color-47: #8cd2ce;
    --color-48: #c4b8d9;
    --color-49: #f883b0;
    --color-50: #a49100;
    --color-51: #f48800;
    --color-52: #27d0df;
    --color-53: #a04a9b;
    --color-54: #4269d0;

    /* history colors */
    --history-unavailable-color: transparent;

    /* input components */
    --input-idle-line-color: rgba(0, 0, 0, 0.42);
    --input-hover-line-color: rgba(0, 0, 0, 0.87);
    --input-disabled-line-color: rgba(0, 0, 0, 0.06);
    --input-outlined-idle-border-color: rgba(0, 0, 0, 0.38);
    --input-outlined-hover-border-color: rgba(0, 0, 0, 0.87);
    --input-outlined-disabled-border-color: rgba(0, 0, 0, 0.06);
    --input-fill-color: rgb(245, 245, 245);
    --input-disabled-fill-color: rgb(250, 250, 250);
    --input-ink-color: rgba(0, 0, 0, 0.87);
    --input-label-ink-color: rgba(0, 0, 0, 0.6);
    --input-disabled-ink-color: rgba(0, 0, 0, 0.37);
    --input-dropdown-icon-color: rgba(0, 0, 0, 0.54);

    /* for label-badge */
    --label-badge-red: var(--error-color);
    --label-badge-blue: var(--info-color);
    --label-badge-green: var(--success-color);
    --label-badge-yellow: var(--warning-color);

    /* state color */
    --state-active-color: var(--amber-color);
    --state-inactive-color: var(--grey-color);
    --state-unavailable-color: var(--state-icon-unavailable-color, var(--disabled-text-color));

    /* state domain colors */
    --state-alarm_control_panel-armed_away-color: var(--green-color);
    --state-alarm_control_panel-armed_custom_bypass-color: var(--green-color);
    --state-alarm_control_panel-armed_home-color: var(--green-color);
    --state-alarm_control_panel-armed_night-color: var(--green-color);
    --state-alarm_control_panel-armed_vacation-color: var(--green-color);
    --state-alarm_control_panel-arming-color: var(--orange-color);
    --state-alarm_control_panel-disarming-color: var(--orange-color);
    --state-alarm_control_panel-pending-color: var(--orange-color);
    --state-alarm_control_panel-triggered-color: var(--red-color);
    --state-alert-off-color: var(--orange-color);
    --state-alert-on-color: var(--red-color);
    --state-binary_sensor-active-color: var(--amber-color);
    --state-binary_sensor-battery-on-color: var(--red-color);
    --state-binary_sensor-carbon_monoxide-on-color: var(--red-color);
    --state-binary_sensor-gas-on-color: var(--red-color);
    --state-binary_sensor-glass_break-on-color: var(--red-color);
    --state-binary_sensor-heat-on-color: var(--red-color);
    --state-binary_sensor-lock-on-color: var(--red-color);
    --state-binary_sensor-moisture-on-color: var(--red-color);
    --state-binary_sensor-problem-on-color: var(--red-color);
    --state-binary_sensor-safety-on-color: var(--red-color);
    --state-binary_sensor-smoke-on-color: var(--red-color);
    --state-binary_sensor-sound-on-color: var(--red-color);
    --state-binary_sensor-tamper-on-color: var(--red-color);
    --state-climate-auto-color: var(--green-color);
    --state-climate-cool-color: var(--blue-color);
    --state-climate-dry-color: var(--orange-color);
    --state-climate-fan_only-color: var(--cyan-color);
    --state-climate-heat-color: var(--deep-orange-color);
    --state-climate-heat-cool-color: var(--amber-color);
    --state-cover-active-color: var(--purple-color);
    --state-device_tracker-active-color: var(--blue-color);
    --state-device_tracker-home-color: var(--green-color);
    --state-fan-active-color: var(--cyan-color);
    --state-humidifier-on-color: var(--blue-color);
    --state-lawn_mower-active-color: var(--teal-color);
    --state-lawn_mower-error-color: var(--red-color);
    --state-light-active-color: var(--amber-color);
    --state-lock-jammed-color: var(--red-color);
    --state-lock-locked-color: var(--green-color);
    --state-lock-locking-color: var(--orange-color);
    --state-lock-unlocked-color: var(--red-color);
    --state-lock-unlocking-color: var(--orange-color);
    --state-lock-open-color: var(--red-color);
    --state-lock-opening-color: var(--orange-color);
    --state-media_player-active-color: var(--light-blue-color);
    --state-person-active-color: var(--blue-color);
    --state-person-home-color: var(--green-color);
    --state-plant-active-color: var(--red-color);
    --state-siren-active-color: var(--red-color);
    --state-sun-above_horizon-color: var(--amber-color);
    --state-sun-below_horizon-color: var(--indigo-color);
    --state-switch-active-color: var(--amber-color);
    --state-update-active-color: var(--orange-color);
    --state-vacuum-active-color: var(--teal-color);
    --state-vacuum-error-color: var(--red-color);
    --state-valve-active-color: var(--blue-color);
    --state-sensor-battery-high-color: var(--green-color);
    --state-sensor-battery-low-color: var(--red-color);
    --state-sensor-battery-medium-color: var(--orange-color);
    --state-water_heater-eco-color: var(--green-color);
    --state-water_heater-electric-color: var(--orange-color);
    --state-water_heater-gas-color: var(--orange-color);
    --state-water_heater-heat_pump-color: var(--orange-color);
    --state-water_heater-high_demand-color: var(--deep-orange-color);
    --state-water_heater-performance-color: var(--deep-orange-color);
    --state-weather-clear_night-color: var(--deep-purple-color);
    --state-weather-cloudy-color: var(--light-grey-color);
    --state-weather-exceptional-color: var(--red-color);
    --state-weather-fog-color: var(--grey-color);
    --state-weather-hail-color: var(--cyan-color);
    --state-weather-lightning_rainy-color: var(--lime-color);
    --state-weather-lightning-color: var(--yellow-color);
    --state-weather-partlycloudy-color: var(--blue-grey-color);
    --state-weather-pouring-color: var(--indigo-color);
    --state-weather-rainy-color: var(--blue-color);
    --state-weather-snowy_rainy-color: var(--light-blue-color);
    --state-weather-snowy-color: #c0e0ff;
    --state-weather-sunny-color: var(--amber-color);
    --state-weather-windy_variant-color: var(--green-color);
    --state-weather-windy-color: var(--green-color);

    /* history colors */
    --history-unknown-color: var(--dark-grey-color);

    --state-icon-error-color: var(--error-state-color, var(--error-color));
    --sidebar-text-color: var(--primary-text-color);
    --sidebar-background-color: var(--card-background-color);
    --sidebar-selected-text-color: var(--primary-color);
    --sidebar-selected-icon-color: var(--primary-color);
    --sidebar-icon-color: rgba(var(--rgb-primary-text-color), 0.6);
    --slider-color: var(--primary-color);
    --slider-secondary-color: var(--light-primary-color);
    --slider-track-color: var(--scrollbar-thumb-color);
    --label-badge-background-color: var(--card-background-color);
    --label-badge-text-color: rgba(var(--rgb-primary-text-color), 0.8);
    --table-header-background-color: var(--input-fill-color);
    --table-row-background-color: var(--primary-background-color);
    --table-row-alternative-background-color: var(--secondary-background-color);
    --data-table-background-color: var(--card-background-color);
    --markdown-code-background-color: var(--primary-background-color);
    --bar-box-shadow: 0 2px 12px var(--shadow-color);

    /* https://github.com/material-components/material-web/blob/master/docs/theming.md */
    --mdc-theme-primary: var(--primary-color);
    --mdc-theme-secondary: var(--accent-color);
    --mdc-theme-background: var(--primary-background-color);
    --mdc-theme-surface: var(--card-background-color);
    --mdc-theme-on-primary: var(--text-primary-color);
    --mdc-theme-on-secondary: var(--text-primary-color);
    --mdc-theme-on-surface: var(--primary-text-color);
    --mdc-theme-text-disabled-on-light: var(--disabled-text-color);
    --mdc-theme-text-primary-on-background: var(--primary-text-color);
    --mdc-theme-text-secondary-on-background: var(--secondary-text-color);
    --mdc-theme-text-hint-on-background: var(--secondary-text-color);
    --mdc-theme-text-icon-on-background: var(--secondary-text-color);
    --mdc-theme-error: var(--error-color);
    --app-header-text-color: var(--sidebar-text-color);
    --app-header-background-color: var(--sidebar-background-color);
    --app-header-border-bottom: 1px solid var(--divider-color);
    --app-theme-color: var(--app-header-background-color);
    --mdc-checkbox-unchecked-color: rgba(var(--rgb-primary-text-color), 0.54);
    --mdc-checkbox-disabled-color: var(--disabled-text-color);
    --mdc-radio-unchecked-color: rgba(var(--rgb-primary-text-color), 0.54);
    --mdc-radio-disabled-color: var(--disabled-text-color);
    --mdc-tab-text-label-color-default: var(--primary-text-color);
    --mdc-button-disabled-ink-color: var(--disabled-text-color);
    --mdc-button-outline-color: var(--outline-color);
    --mdc-dialog-scroll-divider-color: var(--divider-color);
    --mdc-dialog-heading-ink-color: var(--primary-text-color);
    --mdc-dialog-content-ink-color: var(--primary-text-color);
    --mdc-text-field-idle-line-color: var(--input-idle-line-color);
    --mdc-text-field-hover-line-color: var(--input-hover-line-color);
    --mdc-text-field-disabled-line-color: var(--input-disabled-line-color);
    --mdc-text-field-outlined-idle-border-color: var(--input-outlined-idle-border-color);
    --mdc-text-field-outlined-hover-border-color: var(--input-outlined-hover-border-color);
    --mdc-text-field-outlined-disabled-border-color: var(--input-outlined-disabled-border-color);
    --mdc-text-field-fill-color: var(--input-fill-color);
    --mdc-text-field-disabled-fill-color: var(--input-disabled-fill-color);
    --mdc-text-field-ink-color: var(--input-ink-color);
    --mdc-text-field-label-ink-color: var(--input-label-ink-color);
    --mdc-text-field-disabled-ink-color: var(--input-disabled-ink-color);

    --mdc-select-idle-line-color: var(--input-idle-line-color);
    --mdc-select-hover-line-color: var(--input-hover-line-color);
    --mdc-select-outlined-idle-border-color: var(--input-outlined-idle-border-color);
    --mdc-select-outlined-hover-border-color: var(--input-outlined-hover-border-color);
    --mdc-select-outlined-disabled-border-color: var(--input-outlined-disabled-border-color);
    --mdc-select-fill-color: var(--input-fill-color);
    --mdc-select-disabled-fill-color: var(--input-disabled-fill-color);
    --mdc-select-ink-color: var(--input-ink-color);
    --mdc-select-label-ink-color: var(--input-label-ink-color);
    --mdc-select-disabled-ink-color: var(--input-disabled-ink-color);
    --mdc-select-dropdown-icon-color: var(--input-dropdown-icon-color);
    --mdc-select-disabled-dropdown-icon-color: var(--input-disabled-ink-color);
    --ha-assist-chip-filled-container-color: rgba(var(--rgb-primary-text-color), 0.15);
    --ha-assist-chip-active-container-color: rgba(var(--rgb-primary-color), 0.15);
    --chip-background-color: rgba(var(--rgb-primary-text-color), 0.15);
  }
`;
    darkColorStyles = i5`
  html {
    --primary-background-color: #111111;
    --card-background-color: #1c1c1c;
    --secondary-background-color: #282828;
    --clear-background-color: #111111;
    --primary-text-color: #e1e1e1;
    --secondary-text-color: #9b9b9b;
    --disabled-text-color: #6f6f6f;
    --divider-color: rgba(225, 225, 225, 0.12);
    --outline-color: rgba(225, 225, 225, 0.12);
    --outline-hover-color: rgba(225, 225, 225, 0.24);
    --shadow-color: rgba(0, 0, 0, 0.48);

    --scrollbar-thumb-color: rgb(110, 110, 110);

    --mdc-ripple-color: #aaaaaa;
    --mdc-linear-progress-buffer-color: rgba(255, 255, 255, 0.1);

    --input-idle-line-color: rgba(255, 255, 255, 0.42);
    --input-hover-line-color: rgba(255, 255, 255, 0.87);
    --input-disabled-line-color: rgba(255, 255, 255, 0.06);
    --input-outlined-idle-border-color: rgba(255, 255, 255, 0.38);
    --input-outlined-hover-border-color: rgba(255, 255, 255, 0.87);
    --input-outlined-disabled-border-color: rgba(255, 255, 255, 0.06);
    --input-fill-color: rgba(255, 255, 255, 0.05);
    --input-disabled-fill-color: rgba(255, 255, 255, 0.02);
    --input-ink-color: rgba(255, 255, 255, 0.87);
    --input-label-ink-color: rgba(255, 255, 255, 0.6);
    --input-disabled-ink-color: rgba(255, 255, 255, 0.37);
    --input-dropdown-icon-color: rgba(255, 255, 255, 0.54);

    --codemirror-keyword: #c792ea;
    --codemirror-operator: #89ddff;
    --codemirror-variable: #f07178;
    --codemirror-variable-2: #eeffff;
    --codemirror-variable-3: #decb6b;
    --codemirror-builtin: #ffcb6b;
    --codemirror-atom: #f78c6c;
    --codemirror-number: #ff5370;
    --codemirror-def: #82aaff;
    --codemirror-string: #c3e88d;
    --codemirror-string-2: #f07178;
    --codemirror-comment: #545454;
    --codemirror-tag: #ff5370;
    --codemirror-meta: #ffcb6b;
    --codemirror-attribute: #c792ea;
    --codemirror-property: #c792ea;
    --codemirror-qualifier: #decb6b;
    --codemirror-type: #decb6b;
    --energy-grid-return-color: #a280db;
    --map-filter: invert(0.9) hue-rotate(170deg) brightness(1.5) contrast(1.2) saturate(0.3);
    --disabled-color: #464646;

    --ha-button-primary-light-color: #4082a040;
    --ha-button-warning-light-color: #917b54c1;
    --ha-button-neutral-color: #d9dae0;
    --ha-button-neutral-light-color: #6a7081;

    --bar-box-shadow: 0 2px 12px var(--shadow-color);
  }
`;
    DefaultPrimaryColor = extractVar(colorStyles, "primary-color", coreColorVariables);
    DefaultAccentColor = extractVar(colorStyles, "accent-color");
  }
});

// frontend/src/resources/theme/color/semantic.globals.ts
var semanticColorStyles, darkSemanticColorStyles;
var init_semantic_globals = __esm({
  "frontend/src/resources/theme/color/semantic.globals.ts"() {
    init_lit();
    semanticColorStyles = i5`
  html {
    --ha-color-focus: var(--ha-color-neutral-60);

    /* text */
    --ha-color-text-primary: var(--ha-color-neutral-05);
    --ha-color-text-secondary: var(--ha-color-neutral-40);
    --ha-color-text-disabled: var(--ha-color-neutral-60);
    --ha-color-text-link: var(--ha-color-primary-40);

    --ha-color-text-primary-inverted: var(--ha-color-white);
    --ha-color-text-secondary-inverted: var(--ha-color-neutral-20);

    /* border primary */
    --ha-color-border-primary-quiet: var(--ha-color-primary-90);
    --ha-color-border-primary-normal: var(--ha-color-primary-70);
    --ha-color-border-primary-loud: var(--ha-color-primary-40);

    /* border neutral */
    --ha-color-border-neutral-quiet: var(--ha-color-neutral-90);
    --ha-color-border-neutral-normal: var(--ha-color-neutral-60);
    --ha-color-border-neutral-loud: var(--ha-color-neutral-40);

    /* border danger */
    --ha-color-border-danger-quiet: var(--ha-color-red-90);
    --ha-color-border-danger-normal: var(--ha-color-red-70);
    --ha-color-border-danger-loud: var(--ha-color-red-40);

    /* border warning */
    --ha-color-border-warning-quiet: var(--ha-color-orange-90);
    --ha-color-border-warning-normal: var(--ha-color-orange-70);
    --ha-color-border-warning-loud: var(--ha-color-orange-40);

    /* border success */
    --ha-color-border-success-quiet: var(--ha-color-green-90);
    --ha-color-border-success-normal: var(--ha-color-green-70);
    --ha-color-border-success-loud: var(--ha-color-green-40);

    /* fill primary quiet */
    --ha-color-fill-primary-quiet-resting: var(--ha-color-primary-95);
    --ha-color-fill-primary-quiet-hover: var(--ha-color-primary-90);
    --ha-color-fill-primary-quiet-active: var(--ha-color-primary-95);

    /* fill primary normal */
    --ha-color-fill-primary-normal-resting: var(--ha-color-primary-90);
    --ha-color-fill-primary-normal-hover: var(--ha-color-primary-80);
    --ha-color-fill-primary-normal-active: var(--ha-color-primary-90);

    /* fill primary loud */
    --ha-color-fill-primary-loud-resting: var(--ha-color-primary-40);
    --ha-color-fill-primary-loud-hover: var(--ha-color-primary-30);
    --ha-color-fill-primary-loud-active: var(--ha-color-primary-40);

    /* fill neutral quiet */
    --ha-color-fill-neutral-quiet-resting: var(--ha-color-neutral-95);
    --ha-color-fill-neutral-quiet-hover: var(--ha-color-neutral-90);
    --ha-color-fill-neutral-quiet-active: var(--ha-color-neutral-95);

    /* fill neutral normal */
    --ha-color-fill-neutral-normal-resting: var(--ha-color-neutral-90);
    --ha-color-fill-neutral-normal-hover: var(--ha-color-neutral-80);
    --ha-color-fill-neutral-normal-active: var(--ha-color-neutral-90);

    /* fill neutral loud */
    --ha-color-fill-neutral-loud-resting: var(--ha-color-neutral-40);
    --ha-color-fill-neutral-loud-hover: var(--ha-color-neutral-30);
    --ha-color-fill-neutral-loud-active: var(--ha-color-neutral-40);

    /* fill disabled quiet */
    --ha-color-fill-disabled-quiet-resting: var(--ha-color-neutral-95);
    --ha-color-fill-disabled-quiet-hover: var(--ha-color-neutral-90);

    /* fill disabled normal */
    --ha-color-fill-disabled-normal-resting: var(--ha-color-neutral-95);
    --ha-color-fill-disabled-normal-hover: var(--ha-color-neutral-90);

    /* fill disabled loud */
    --ha-color-fill-disabled-loud-resting: var(--ha-color-neutral-80);
    --ha-color-fill-disabled-loud-hover: var(--ha-color-neutral-70);

    /* fill danger quiet */
    --ha-color-fill-danger-quiet-resting: var(--ha-color-red-95);
    --ha-color-fill-danger-quiet-hover: var(--ha-color-red-90);
    --ha-color-fill-danger-quiet-active: var(--ha-color-red-95);

    /* fill danger normal */
    --ha-color-fill-danger-normal-resting: var(--ha-color-red-90);
    --ha-color-fill-danger-normal-hover: var(--ha-color-red-80);
    --ha-color-fill-danger-normal-active: var(--ha-color-red-90);

    /* fill danger loud */
    --ha-color-fill-danger-loud-resting: var(--ha-color-red-50);
    --ha-color-fill-danger-loud-hover: var(--ha-color-red-40);
    --ha-color-fill-danger-loud-active: var(--ha-color-red-50);

    /* fill warning quiet */
    --ha-color-fill-warning-quiet-resting: var(--ha-color-orange-95);
    --ha-color-fill-warning-quiet-hover: var(--ha-color-orange-90);
    --ha-color-fill-warning-quiet-active: var(--ha-color-orange-95);

    /* fill warning normal */
    --ha-color-fill-warning-normal-resting: var(--ha-color-orange-90);
    --ha-color-fill-warning-normal-hover: var(--ha-color-orange-80);
    --ha-color-fill-warning-normal-active: var(--ha-color-orange-90);

    /* fill warning loud */
    --ha-color-fill-warning-loud-resting: var(--ha-color-orange-70);
    --ha-color-fill-warning-loud-hover: var(--ha-color-orange-50);
    --ha-color-fill-warning-loud-active: var(--ha-color-orange-70);

    /* fill success quiet */
    --ha-color-fill-success-quiet-resting: var(--ha-color-green-95);
    --ha-color-fill-success-quiet-hover: var(--ha-color-green-90);
    --ha-color-fill-success-quiet-active: var(--ha-color-green-95);

    /* fill success normal */
    --ha-color-fill-success-normal-resting: var(--ha-color-green-90);
    --ha-color-fill-success-normal-hover: var(--ha-color-green-80);
    --ha-color-fill-success-normal-active: var(--ha-color-green-90);

    /* fill success loud */
    --ha-color-fill-success-loud-resting: var(--ha-color-green-50);
    --ha-color-fill-success-loud-hover: var(--ha-color-green-40);
    --ha-color-fill-success-loud-active: var(--ha-color-green-50);

    /* on primary */
    --ha-color-on-primary-quiet: var(--ha-color-primary-50);
    --ha-color-on-primary-normal: var(--ha-color-primary-40);
    --ha-color-on-primary-loud: var(--white-color);

    /* on neutral */
    --ha-color-on-neutral-quiet: var(--ha-color-neutral-50);
    --ha-color-on-neutral-normal: var(--ha-color-neutral-40);
    --ha-color-on-neutral-loud: var(--white-color);

    /* on disabled */
    --ha-color-on-disabled-quiet: var(--ha-color-neutral-80);
    --ha-color-on-disabled-normal: var(--ha-color-neutral-70);
    --ha-color-on-disabled-loud: var(--ha-color-neutral-95);

    /* on danger */
    --ha-color-on-danger-quiet: var(--ha-color-red-50);
    --ha-color-on-danger-normal: var(--ha-color-red-40);
    --ha-color-on-danger-loud: var(--white-color);

    /* on warning */
    --ha-color-on-warning-quiet: var(--ha-color-orange-50);
    --ha-color-on-warning-normal: var(--ha-color-orange-40);
    --ha-color-on-warning-loud: var(--white-color);

    /* on success */
    --ha-color-on-success-quiet: var(--ha-color-green-50);
    --ha-color-on-success-normal: var(--ha-color-green-40);
    --ha-color-on-success-loud: var(--white-color);

    /* Surfaces */
    --ha-color-surface-default: var(--ha-color-white);
    --ha-color-surface-low: var(--ha-color-neutral-95);
    --ha-color-surface-lower: var(--ha-color-neutral-90);
    --ha-color-surface-default-inverted: var(--ha-color-neutral-10);
    --ha-color-surface-low-inverted: var(--ha-color-neutral-05);
    --ha-color-surface-lower-inverted: var(--ha-color-black);
    --ha-color-on-surface-default: var(--ha-color-neutral-05);

    /* forms */
    --ha-color-form-background: var(--ha-color-neutral-95);
    --ha-color-form-background-hover: var(--ha-color-neutral-90);
    --ha-color-form-background-disabled: var(--ha-color-neutral-80);

    /* Scrollable fade */
    --ha-color-shadow-scrollable-fade: rgba(0, 0, 0, 0.08);
  }
`;
    darkSemanticColorStyles = i5`
  html {
    /* text */
    --ha-color-text-primary: var(--white-color);
    --ha-color-text-secondary: var(--ha-color-neutral-80);
    --ha-color-text-link: var(--ha-color-primary-60);

    --ha-color-text-primary-inverted: var(--ha-color-black);
    --ha-color-text-secondary-inverted: var(--ha-color-neutral-40);

    /* border primary */
    --ha-color-border-normal: var(--ha-color-primary-50);

    /* border neutral */
    --ha-color-border-neutral-quiet: var(--ha-color-neutral-40);
    --ha-color-border-neutral-normal: var(--ha-color-neutral-50);
    --ha-color-border-neutral-loud: var(--ha-color-neutral-70);

    /* border danger */
    --ha-color-border-danger-normal: var(--ha-color-red-50);
    --ha-color-border-danger-loud: var(--ha-color-red-50);

    /* border warning */
    --ha-color-border-warning-normal: var(--ha-color-orange-50);
    --ha-color-border-warning-loud: var(--ha-color-orange-50);

    /* fill primary quiet */
    --ha-color-fill-primary-quiet-resting: var(--ha-color-primary-05);
    --ha-color-fill-primary-quiet-hover: var(--ha-color-primary-10);
    --ha-color-fill-primary-quiet-active: var(--ha-color-primary-05);

    /* fill primary normal */
    --ha-color-fill-primary-normal-resting: var(--ha-color-primary-10);
    --ha-color-fill-primary-normal-hover: var(--ha-color-primary-20);
    --ha-color-fill-primary-normal-active: var(--ha-color-primary-10);

    /* fill neutral quiet */
    --ha-color-fill-neutral-quiet-resting: var(--ha-color-neutral-05);
    --ha-color-fill-neutral-quiet-hover: var(--ha-color-neutral-10);
    --ha-color-fill-neutral-quiet-active: var(--ha-color-neutral-00);

    /* fill neutral normal */
    --ha-color-fill-neutral-normal-resting: var(--ha-color-neutral-10);
    --ha-color-fill-neutral-normal-hover: var(--ha-color-neutral-20);
    --ha-color-fill-neutral-normal-active: var(--ha-color-neutral-10);

    /* fill neutral loud */
    --ha-color-fill-neutral-loud-resting: var(--ha-color-neutral-60);
    --ha-color-fill-neutral-loud-hover: var(--ha-color-neutral-70);
    --ha-color-fill-neutral-loud-active: var(--ha-color-neutral-60);

    /* fill disabled quiet */
    --ha-color-fill-disabled-quiet-resting: var(--ha-color-neutral-10);
    --ha-color-fill-disabled-quiet-hover: var(--ha-color-neutral-20);

    /* fill disabled normal */
    --ha-color-fill-disabled-normal-resting: var(--ha-color-neutral-20);
    --ha-color-fill-disabled-normal-hover: var(--ha-color-neutral-30);

    /* fill disabled loud */
    --ha-color-fill-disabled-loud-resting: var(--ha-color-neutral-30);
    --ha-color-fill-disabled-loud-hover: var(--ha-color-neutral-40);

    /* fill danger quiet */
    --ha-color-fill-danger-quiet-resting: var(--ha-color-red-05);
    --ha-color-fill-danger-quiet-hover: var(--ha-color-red-10);
    --ha-color-fill-danger-quiet-active: var(--ha-color-red-05);

    /* fill danger normal */
    --ha-color-fill-danger-normal-resting: var(--ha-color-red-10);
    --ha-color-fill-danger-normal-hover: var(--ha-color-red-20);
    --ha-color-fill-danger-normal-active: var(--ha-color-red-10);

    /* fill danger loud */
    --ha-color-fill-danger-loud-resting: var(--ha-color-red-40);
    --ha-color-fill-danger-loud-hover: var(--ha-color-red-30);
    --ha-color-fill-danger-loud-active: var(--ha-color-red-40);

    /* fill warning quiet */
    --ha-color-fill-warning-quiet-resting: var(--ha-color-orange-05);
    --ha-color-fill-warning-quiet-hover: var(--ha-color-orange-10);
    --ha-color-fill-warning-quiet-active: var(--ha-color-orange-05);

    /* fill warning normal */
    --ha-color-fill-warning-normal-resting: var(--ha-color-orange-10);
    --ha-color-fill-warning-normal-hover: var(--ha-color-orange-20);
    --ha-color-fill-warning-normal-active: var(--ha-color-orange-10);

    /* fill warning loud */
    --ha-color-fill-warning-loud-resting: var(--ha-color-orange-40);
    --ha-color-fill-warning-loud-hover: var(--ha-color-orange-30);
    --ha-color-fill-warning-loud-active: var(--ha-color-orange-40);

    /* fill success quiet */
    --ha-color-fill-success-quiet-resting: var(--ha-color-green-05);
    --ha-color-fill-success-quiet-hover: var(--ha-color-green-10);
    --ha-color-fill-success-quiet-active: var(--ha-color-green-05);

    /* fill success normal */
    --ha-color-fill-success-normal-resting: var(--ha-color-green-10);
    --ha-color-fill-success-normal-hover: var(--ha-color-green-20);
    --ha-color-fill-success-normal-active: var(--ha-color-green-10);

    /* fill success loud */
    --ha-color-fill-success-loud-resting: var(--ha-color-green-40);
    --ha-color-fill-success-loud-hover: var(--ha-color-green-30);
    --ha-color-fill-success-loud-active: var(--ha-color-green-40);

    /* on primary */
    --ha-color-on-primary-quiet: var(--ha-color-primary-70);
    --ha-color-on-primary-normal: var(--ha-color-primary-60);

    /* on neutral */
    --ha-color-on-neutral-quiet: var(--ha-color-neutral-70);
    --ha-color-on-neutral-normal: var(--ha-color-neutral-60);
    --ha-color-on-neutral-loud: var(--white-color);

    /* on disabled */
    --ha-color-on-disabled-quiet: var(--ha-color-neutral-40);
    --ha-color-on-disabled-normal: var(--ha-color-neutral-50);
    --ha-color-on-disabled-loud: var(--ha-color-neutral-50);

    /* on danger */
    --ha-color-on-danger-quiet: var(--ha-color-red-70);
    --ha-color-on-danger-normal: var(--ha-color-red-60);
    --ha-color-on-danger-loud: var(--white-color);

    /* on warning */
    --ha-color-on-warning-quiet: var(--ha-color-orange-70);
    --ha-color-on-warning-normal: var(--ha-color-orange-60);
    --ha-color-on-warning-loud: var(--white-color);

    /* on success */
    --ha-color-on-success-quiet: var(--ha-color-green-70);
    --ha-color-on-success-normal: var(--ha-color-green-60);
    --ha-color-on-success-loud: var(--white-color);

    /* Surfaces */
    --ha-color-surface-default: var(--ha-color-neutral-10);
    --ha-color-surface-low: var(--ha-color-neutral-05);
    --ha-color-surface-lower: var(--ha-color-black);
    --ha-color-surface-default-inverted: var(--ha-color-white);
    --ha-color-surface-low-inverted: var(--ha-color-neutral-95);
    --ha-color-surface-lower-inverted: var(--ha-color-90);
    --ha-color-on-surface-default: var(--ha-color-neutral-95);

    /* forms */
    --ha-color-form-background: var(--ha-color-neutral-20);
    --ha-color-form-background-hover: var(--ha-color-neutral-30);
    --ha-color-form-background-disabled: var(--ha-color-neutral-20);
  }
`;
  }
});

// frontend/src/resources/theme/color/wa.globals.ts
var waColorStyles;
var init_wa_globals = __esm({
  "frontend/src/resources/theme/color/wa.globals.ts"() {
    init_lit();
    waColorStyles = i5`
  html {
    --wa-color-brand-fill-loud: var(--ha-color-fill-primary-loud-resting);
    --wa-color-brand-fill-normal: var(--ha-color-fill-primary-normal-resting);
    --wa-color-brand-fill-quiet: var(--ha-color-fill-primary-quiet-hover);
    --wa-color-brand-border-loud: var(--ha-color-border-primary-loud);
    --wa-color-brand-border-normal: var(--ha-color-primary-50);
    --wa-color-brand-border-quiet: var(--ha-color-border-primary-quiet);
    --wa-color-brand-on-loud: var(--ha-color-on-primary-loud);
    --wa-color-brand-on-normal: var(--ha-color-on-primary-normal);
    --wa-color-brand-on-quiet: var(--ha-color-on-primary-quiet);

    --wa-color-neutral-fill-loud: var(--ha-color-fill-neutral-loud-resting);
    --wa-color-neutral-fill-normal: var(--ha-color-fill-neutral-normal-resting);
    --wa-color-neutral-fill-quiet: var(--ha-color-fill-neutral-quiet-hover);
    --wa-color-neutral-border-loud: var(--ha-color-border-neutral-loud);
    --wa-color-neutral-border-normal: var(--ha-color-border-neutral-normal);
    --wa-color-neutral-border-quiet: var(--ha-color-border-neutral-quiet);
    --wa-color-neutral-on-loud: var(--ha-color-on-neutral-loud);
    --wa-color-neutral-on-normal: var(--ha-color-on-neutral-normal);
    --wa-color-neutral-on-quiet: var(--ha-color-on-neutral-quiet);

    --wa-color-success-fill-loud: var(--ha-color-fill-success-loud-resting);
    --wa-color-success-fill-normal: var(--ha-color-fill-success-normal-resting);
    --wa-color-success-fill-quiet: var(--ha-color-fill-success-quiet-hover);
    --wa-color-success-border-loud: var(--ha-color-border-success-loud);
    --wa-color-success-border-normal: var(--ha-color-border-success-normal);
    --wa-color-success-border-quiet: var(--ha-color-border-success-quiet);
    --wa-color-success-on-loud: var(--ha-color-on-success-loud);
    --wa-color-success-on-normal: var(--ha-color-on-success-normal);
    --wa-color-success-on-quiet: var(--ha-color-on-success-quiet);

    --wa-color-warning-fill-loud: var(--ha-color-fill-warning-loud-resting);
    --wa-color-warning-fill-normal: var(--ha-color-fill-warning-normal-resting);
    --wa-color-warning-fill-quiet: var(--ha-color-fill-warning-quiet-hover);
    --wa-color-warning-border-loud: var(--ha-color-border-warning-loud);
    --wa-color-warning-border-normal: var(--ha-color-border-warning-normal);
    --wa-color-warning-border-quiet: var(--ha-color-border-warning-quiet);
    --wa-color-warning-on-loud: var(--ha-color-on-warning-loud);
    --wa-color-warning-on-normal: var(--ha-color-on-warning-normal);
    --wa-color-warning-on-quiet: var(--ha-color-on-warning-quiet);

    --wa-color-danger-fill-loud: var(--ha-color-fill-danger-loud-resting);
    --wa-color-danger-fill-normal: var(--ha-color-fill-danger-normal-resting);
    --wa-color-danger-fill-quiet: var(--ha-color-fill-danger-quiet-hover);
    --wa-color-danger-border-loud: var(--ha-color-border-danger-loud);
    --wa-color-danger-border-normal: var(--ha-color-border-danger-normal);
    --wa-color-danger-border-quiet: var(--ha-color-border-danger-quiet);
    --wa-color-danger-on-loud: var(--ha-color-on-danger-loud);
    --wa-color-danger-on-normal: var(--ha-color-on-danger-normal);
    --wa-color-danger-on-quiet: var(--ha-color-on-danger-quiet);

    --wa-color-text-quiet: var(--ha-color-text-secondary);

    --wa-color-text-normal: var(--primary-text-color);
    --wa-color-surface-default: var(--card-background-color);
    --wa-color-surface-raised: var(--ha-dialog-surface-background, var(--mdc-theme-surface, #fff));
    --wa-panel-border-radius: var(--ha-border-radius-3xl);
    --wa-panel-border-style: solid;
    --wa-panel-border-width: 1px;
    --wa-color-surface-border: var(--ha-color-border-neutral-quiet);

    --wa-focus-ring-color: var(--ha-color-focus);
    --wa-shadow-l: 4px 8px 12px 0 rgba(0, 0, 0, 0.3);

    --wa-form-control-background-color: var(--wa-color-surface-raised);
    --wa-form-control-border-color: var(--ha-color-border-neutral-quiet);
    --wa-form-control-value-color: var(--primary-text-color);
    --wa-form-control-placeholder-color: var(--ha-color-text-secondary);
  }
`;
  }
});

// frontend/src/resources/theme/color/index.ts
var darkColorVariables, colorDerivedVariables, colorStylesCollection;
var init_color = __esm({
  "frontend/src/resources/theme/color/index.ts"() {
    init_derived_css_vars();
    init_color_globals();
    init_core_globals();
    init_semantic_globals();
    init_wa_globals();
    darkColorVariables = {
      ...extractVars(darkColorStyles),
      ...extractVars(darkSemanticColorStyles)
    };
    colorDerivedVariables = {
      ...extractDerivedVars(colorStyles),
      ...extractDerivedVars(semanticColorStyles),
      ...extractDerivedVars(waColorStyles)
    };
    colorStylesCollection = [
      coreColorStyles.toString(),
      semanticColorStyles.toString(),
      colorStyles.toString(),
      waColorStyles.toString()
    ];
  }
});

// frontend/src/resources/theme/semantic.globals.ts
var semanticStyles, darkSemanticStyles, darkSemanticVariables;
var init_semantic_globals2 = __esm({
  "frontend/src/resources/theme/semantic.globals.ts"() {
    init_lit();
    init_derived_css_vars();
    semanticStyles = i5`
  html {
    --ha-box-shadow-s: 0 1px 2px 0 rgba(0, 0, 0, 0.08), 0 1px 3px 0 rgba(0, 0, 0, 0.12);
    --ha-box-shadow-m: 0 3px 6px -1px rgba(0, 0, 0, 0.1), 0 8px 16px -2px rgba(0, 0, 0, 0.15);
    --ha-box-shadow-l: 0 6px 12px -3px rgba(0, 0, 0, 0.12), 0 16px 32px -6px rgba(0, 0, 0, 0.2);
  }
`;
    darkSemanticStyles = i5`
  html {
    --ha-box-shadow-s: 0 1px 2px 0 rgba(0, 0, 0, 0.4), 0 1px 3px 0 rgba(0, 0, 0, 0.5);
    --ha-box-shadow-m: 0 3px 6px -1px rgba(0, 0, 0, 0.35), 0 8px 16px -2px rgba(0, 0, 0, 0.45);
    --ha-box-shadow-l: 0 6px 12px -3px rgba(0, 0, 0, 0.4), 0 16px 32px -6px rgba(0, 0, 0, 0.55);
  }
`;
    darkSemanticVariables = extractVars(darkSemanticStyles);
  }
});

// frontend/src/resources/roboto.ts
var fontStyles;
var init_roboto = __esm({
  "frontend/src/resources/roboto.ts"() {
    init_lit();
    fontStyles = i5`
  @font-face {
    font-family: "Roboto";
    font-display: swap;
    src:
      local("Roboto Thin"),
      local("Roboto-Thin"),
      url(${r6("/static/")}fonts/roboto/Roboto-Thin.woff2)
        format("woff2");
    font-weight: 100;
    font-style: normal;
  }
  @font-face {
    font-family: "Roboto";
    font-display: swap;
    src:
      local("Roboto Thin Italic"),
      local("Roboto-ThinItalic"),
      url(${r6("/static/")}fonts/roboto/Roboto-ThinItalic.woff2)
        format("woff2");
    font-weight: 100;
    font-style: italic;
  }
  @font-face {
    font-family: "Roboto";
    font-display: swap;
    src:
      local("Roboto Light"),
      local("Roboto-Light"),
      url(${r6("/static/")}fonts/roboto/Roboto-Light.woff2)
        format("woff2");
    font-weight: 300;
    font-style: normal;
  }
  @font-face {
    font-family: "Roboto";
    font-display: swap;
    src:
      local("Roboto Light Italic"),
      local("Roboto-LightItalic"),
      url(${r6("/static/")}fonts/roboto/Roboto-LightItalic.woff2)
        format("woff2");
    font-weight: 300;
    font-style: italic;
  }
  @font-face {
    font-family: "Roboto";
    font-display: swap;
    src:
      local("Roboto Regular"),
      local("Roboto-Regular"),
      url(${r6("/static/")}fonts/roboto/Roboto-Regular.woff2)
        format("woff2");
    font-weight: 400;
    font-style: normal;
  }
  @font-face {
    font-family: "Roboto";
    font-display: swap;
    src:
      local("Roboto Italic"),
      local("Roboto-Italic"),
      url(${r6("/static/")}fonts/roboto/Roboto-RegularItalic.woff2)
        format("woff2");
    font-weight: 400;
    font-style: italic;
  }
  @font-face {
    font-family: "Roboto";
    font-display: swap;
    src:
      local("Roboto Medium"),
      local("Roboto-Medium"),
      url(${r6("/static/")}fonts/roboto/Roboto-Medium.woff2)
        format("woff2");
    font-weight: 500;
    font-style: normal;
  }
  @font-face {
    font-family: "Roboto";
    font-display: swap;
    src:
      local("Roboto Medium Italic"),
      local("Roboto-MediumItalic"),
      url(${r6("/static/")}fonts/roboto/Roboto-MediumItalic.woff2)
        format("woff2");
    font-weight: 500;
    font-style: italic;
  }
  @font-face {
    font-family: "Roboto";
    font-display: swap;
    src:
      local("Roboto Bold"),
      local("Roboto-Bold"),
      url(${r6("/static/")}fonts/roboto/Roboto-Bold.woff2)
        format("woff2");
    font-weight: 700;
    font-style: normal;
  }
  @font-face {
    font-family: "Roboto";
    font-display: swap;
    src:
      local("Roboto Bold Italic"),
      local("Roboto-BoldItalic"),
      url(${r6("/static/")}fonts/roboto/Roboto-BoldItalic.woff2)
        format("woff2");
    font-weight: 700;
    font-style: italic;
  }
  @font-face {
    font-family: "Roboto";
    font-display: swap;
    src:
      local("Roboto Black"),
      local("Roboto-Black"),
      url(${r6("/static/")}fonts/roboto/Roboto-Black.woff2)
        format("woff2");
    font-weight: 900;
    font-style: normal;
  }
  @font-face {
    font-family: "Roboto";
    font-display: swap;
    src:
      local("Roboto Black Italic"),
      local("Roboto-BlackItalic"),
      url(${r6("/static/")}fonts/roboto/Roboto-BlackItalic.woff2)
        format("woff2");
    font-weight: 900;
    font-style: italic;
  }
`;
  }
});

// frontend/src/resources/theme/animations.globals.ts
var animationStyles;
var init_animations_globals = __esm({
  "frontend/src/resources/theme/animations.globals.ts"() {
    init_lit();
    animationStyles = i5`
  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes fade-out {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }

  @keyframes scale {
    from {
      transform: scale(0);
    }
    to {
      transform: scale(1);
    }
  }
`;
  }
});

// frontend/src/resources/theme/core.globals.ts
var coreStyles, coreDerivedVariables;
var init_core_globals2 = __esm({
  "frontend/src/resources/theme/core.globals.ts"() {
    init_lit();
    init_derived_css_vars();
    coreStyles = i5`
  html {
    --ha-border-width-sm: 1px;
    --ha-border-width-md: 2px;
    --ha-border-width-lg: 3px;

    --ha-border-radius-sm: 4px;
    --ha-border-radius-md: 8px;
    --ha-border-radius-lg: 12px;
    --ha-border-radius-xl: 16px;
    --ha-border-radius-2xl: 20px;
    --ha-border-radius-3xl: 24px;
    --ha-border-radius-4xl: 28px;
    --ha-border-radius-5xl: 32px;
    --ha-border-radius-6xl: 36px;
    --ha-border-radius-pill: 9999px;
    --ha-border-radius-circle: 50%;
    --ha-border-radius-square: 0;
    --ha-picture-border-radius: var(--ha-border-radius-lg);
    --ha-picture-border-radius-sm: var(--ha-border-radius-sm);

    /* Spacing */
    --ha-space-1: 4px;
    --ha-space-2: 8px;
    --ha-space-3: 12px;
    --ha-space-4: 16px;
    --ha-space-5: 20px;
    --ha-space-6: 24px;
    --ha-space-7: 28px;
    --ha-space-8: 32px;
    --ha-space-9: 36px;
    --ha-space-10: 40px;
    --ha-space-11: 44px;
    --ha-space-12: 48px;
    --ha-space-13: 52px;
    --ha-space-14: 56px;
    --ha-space-15: 60px;
    --ha-space-16: 64px;
    --ha-space-17: 68px;
    --ha-space-18: 72px;
    --ha-space-19: 76px;
    --ha-space-20: 80px;

    /* Content layout */
    --ha-content-width-narrow: 720px;
    --ha-content-width-wide: 1280px;
    --ha-content-gutter: var(--ha-space-4);

    --ha-animation-duration-none: 1ms;
    --ha-animation-duration-instant: 75ms;
    --ha-animation-duration-fast: 150ms;
    --ha-animation-duration-normal: 250ms;
    --ha-animation-duration-slow: 350ms;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      --ha-animation-duration-none: 1ms;
      --ha-animation-duration-instant: 1ms;
      --ha-animation-duration-fast: 1ms;
      --ha-animation-duration-normal: 1ms;
      --ha-animation-duration-slow: 1ms;
    }
  }
`;
    coreDerivedVariables = extractDerivedVars(coreStyles);
  }
});

// frontend/src/resources/theme/main.globals.ts
var mainStyles, mainDerivedVariables;
var init_main_globals = __esm({
  "frontend/src/resources/theme/main.globals.ts"() {
    init_lit();
    init_derived_css_vars();
    mainStyles = i5`
  html {
    height: 100vh;

    /* for header */
    --header-height: 56px;

    /* opacity for dark text on a light background */
    --dark-divider-opacity: 0.12;
    --dark-disabled-opacity: 0.38; /* or hint text or icon */
    --dark-secondary-opacity: 0.54;
    --dark-primary-opacity: 0.87;

    /* opacity for light text on a dark background */
    --light-divider-opacity: 0.12;
    --light-disabled-opacity: 0.3; /* or hint text or icon */
    --light-secondary-opacity: 0.7;
    --light-primary-opacity: 1;

    direction: ltr;
    --direction: ltr;
    --float-start: left;
    --float-end: right;
    --margin-title-ltr: 0 0 0 24px;
    --margin-title-rtl: 0 24px 0 0;

    /* Safe area insets */
    --safe-area-inset-top: var(--app-safe-area-inset-top, env(safe-area-inset-top, 0px));
    --safe-area-inset-bottom: var(--app-safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));
    --safe-area-inset-left: var(--app-safe-area-inset-left, env(safe-area-inset-left, 0px));
    --safe-area-inset-right: var(--app-safe-area-inset-right, env(safe-area-inset-right, 0px));

    /* Safe area inset x and y */
    --safe-area-inset-x: calc(var(--safe-area-inset-left, 0px) + var(--safe-area-inset-right, 0px));
    --safe-area-inset-y: calc(var(--safe-area-inset-top, 0px) + var(--safe-area-inset-bottom, 0px));

    /* Offsets for centering elements within asymmetric safe areas */
    --safe-area-offset-left: calc(max(var(--safe-area-inset-left, 0px) - var(--safe-area-inset-right, 0px), 0px) / 2);
    --safe-area-offset-right: calc(max(var(--safe-area-inset-right, 0px) - var(--safe-area-inset-left, 0px), 0px) / 2);
    --safe-area-offset-top: calc(max(var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px), 0px) / 2);
    --safe-area-offset-bottom: calc(max(var(--safe-area-inset-bottom, 0px) - var(--safe-area-inset-top, 0px), 0px) / 2);

    /* Safe width and height for use instead of 100vw and 100vh
     * when working with areas like dialogs which need to fill the entire safe area.
     */
    --safe-width: calc(100vw - var(--safe-area-inset-left) - var(--safe-area-inset-right));
    --safe-height: calc(100vh - var(--safe-area-inset-top) - var(--safe-area-inset-bottom));

    /* dialog backdrop filter */
    --ha-dialog-scrim-backdrop-filter: brightness(68%);

    /* scrollbar */
    scrollbar-color: var(--scrollbar-thumb-color) transparent;
    scrollbar-width: thin;
  }

  html::-webkit-scrollbar {
    width: 0.4rem;
    height: 0.4rem;
  }

  html::-webkit-scrollbar-thumb {
    border-radius: var(--ha-border-radius-sm);
    background: var(--scrollbar-thumb-color);
    border: 3px solid transparent;
  }
`;
    mainDerivedVariables = extractDerivedVars(mainStyles);
  }
});

// frontend/src/resources/theme/typography.globals.ts
var typographyStyles, typographyDerivedVariables, haFontFamilyBody, haFontSmoothing, haMozOsxFontSmoothing;
var init_typography_globals = __esm({
  "frontend/src/resources/theme/typography.globals.ts"() {
    init_lit();
    init_derived_css_vars();
    typographyStyles = i5`
  html {
    --ha-font-family-body: Roboto, Noto, sans-serif;
    --ha-font-family-code: monospace;
    --ha-font-family-longform: ui-sans-serif, system-ui, sans-serif;

    font-size: 14px;
    --ha-font-size-scale: 1;
    --ha-font-size-xs: calc(10px * var(--ha-font-size-scale)); /* 0.714286rem */
    --ha-font-size-s: calc(12px * var(--ha-font-size-scale)); /* 0.857143rem */
    --ha-font-size-m: calc(14px * var(--ha-font-size-scale)); /* 1rem */
    --ha-font-size-l: calc(16px * var(--ha-font-size-scale)); /* 1.142857rem */
    --ha-font-size-xl: calc(20px * var(--ha-font-size-scale)); /* 1.428571rem */
    --ha-font-size-2xl: calc(24px * var(--ha-font-size-scale)); /* 1.714286rem */
    --ha-font-size-3xl: calc(28px * var(--ha-font-size-scale)); /* 2rem */
    --ha-font-size-4xl: calc(32px * var(--ha-font-size-scale)); /* 2.285714rem */
    --ha-font-size-5xl: calc(40px * var(--ha-font-size-scale)); /* 2.857143rem */

    --ha-font-weight-light: 300;
    --ha-font-weight-normal: 400;
    --ha-font-weight-medium: 500;
    --ha-font-weight-bold: 700;

    --ha-font-family-heading: var(--ha-font-family-body);
    --ha-font-weight-body: var(--ha-font-weight-normal);
    --ha-font-weight-heading: var(--ha-font-weight-bold);
    --ha-font-weight-action: var(--ha-font-weight-medium);

    --ha-line-height-condensed: 1.2;
    --ha-line-height-normal: 1.6;
    --ha-line-height-expanded: 2;

    --ha-font-smoothing: antialiased;
    --ha-moz-osx-font-smoothing: grayscale;
  }
`;
    typographyDerivedVariables = extractDerivedVars(typographyStyles);
    haFontFamilyBody = extractVar(typographyStyles, "ha-font-family-body");
    haFontSmoothing = extractVar(typographyStyles, "ha-font-smoothing");
    haMozOsxFontSmoothing = extractVar(typographyStyles, "ha-moz-osx-font-smoothing");
  }
});

// ../frontend/node_modules/.pnpm/@home-assistant+webawesome@_7cf525ef60867bbba184ee9292141e68/node_modules/@home-assistant/webawesome/dist/styles/utilities/scroll-lock.css.js
var scroll_lock_css_default;
var init_scroll_lock_css = __esm({
  "../frontend/node_modules/.pnpm/@home-assistant+webawesome@_7cf525ef60867bbba184ee9292141e68/node_modules/@home-assistant/webawesome/dist/styles/utilities/scroll-lock.css.js"() {
    init_lit();
    scroll_lock_css_default = i5`@layer wa-utilities {
  @supports (scrollbar-gutter: stable) {
    .wa-scroll-lock {
      scrollbar-gutter: var(--wa-scroll-lock-gutter) !important;
    }
    .wa-scroll-lock body {
      overflow: hidden !important;
    }
  }
  @supports not (scrollbar-gutter: stable) {
    .wa-scroll-lock body {
      padding-right: var(--wa-scroll-lock-size) !important;
      overflow: hidden !important;
    }
  }
}
`;
  }
});

// frontend/src/resources/theme/wa.globals.ts
var waMainStyles, waMainDerivedVariables;
var init_wa_globals2 = __esm({
  "frontend/src/resources/theme/wa.globals.ts"() {
    init_scroll_lock_css();
    init_lit();
    init_derived_css_vars();
    waMainStyles = i5`
  html {
    --wa-focus-ring-style: solid;
    --wa-focus-ring-width: 2px;
    --wa-focus-ring-offset: 2px;
    --wa-focus-ring: var(--wa-focus-ring-style) var(--wa-focus-ring-width) var(--wa-focus-ring-color);

    --wa-space-xs: var(--ha-space-2);
    --wa-space-m: var(--ha-space-4);
    --wa-space-l: var(--ha-space-6);
    --wa-space-xl: var(--ha-space-8);

    --wa-font-weight-action: var(--ha-font-weight-medium);
    --wa-font-weight-body: var(--ha-font-weight-normal);
    --wa-transition-normal: var(--ha-animation-duration-fast);
    --wa-transition-fast: var(--ha-animation-duration-instant);
    --wa-transition-easing: ease;

    --wa-border-style: solid;
    --wa-border-width-s: var(--ha-border-width-sm);
    --wa-border-width-m: var(--ha-border-width-md);
    --wa-border-width-l: var(--ha-border-width-lg);
    --wa-border-radius-s: var(--ha-border-radius-sm);
    --wa-border-radius-m: var(--ha-border-radius-md);
    --wa-border-radius-l: var(--ha-border-radius-lg);
    --wa-border-radius-pill: var(--ha-border-radius-pill);

    --wa-line-height-condensed: var(--ha-line-height-condensed);

    --wa-font-size-s: var(--ha-font-size-s);
    --wa-font-size-m: var(--ha-font-size-m);
    --wa-font-size-l: var(--ha-font-size-l);
    --wa-shadow-s: var(--ha-box-shadow-s);
    --wa-shadow-m: var(--ha-box-shadow-m);
    --wa-shadow-l: var(--ha-box-shadow-l);

    --wa-form-control-padding-block: 0.75em;
    --wa-form-control-value-line-height: var(--wa-line-height-condensed);
    --wa-form-control-value-font-weight: var(--wa-font-weight-body);
    --wa-form-control-border-radius: var(--wa-border-radius-l);
    --wa-form-control-border-style: var(--wa-border-style);
    --wa-form-control-border-width: var(--wa-border-width-s);
    --wa-form-control-height: 40px;
    --wa-form-control-padding-inline: var(--ha-space-3);
  }

  ${scroll_lock_css_default}
`;
    waMainDerivedVariables = extractDerivedVars(waMainStyles);
  }
});

// frontend/src/resources/theme/theme.ts
var themeStyles, derivedStyles;
var init_theme = __esm({
  "frontend/src/resources/theme/theme.ts"() {
    init_roboto();
    init_animations_globals();
    init_color();
    init_core_globals2();
    init_main_globals();
    init_semantic_globals2();
    init_typography_globals();
    init_wa_globals2();
    themeStyles = [
      coreStyles.toString(),
      mainStyles.toString(),
      typographyStyles.toString(),
      semanticStyles.toString(),
      ...colorStylesCollection,
      fontStyles.toString(),
      waMainStyles.toString(),
      animationStyles.toString()
    ].join("");
    derivedStyles = {
      ...coreDerivedVariables,
      ...mainDerivedVariables,
      ...typographyDerivedVariables,
      ...colorDerivedVariables,
      ...waMainDerivedVariables
    };
  }
});

// ../frontend/node_modules/.pnpm/color-name@2.1.1/node_modules/color-name/index.js
var colors, color_name_default;
var init_color_name = __esm({
  "../frontend/node_modules/.pnpm/color-name@2.1.1/node_modules/color-name/index.js"() {
    colors = {
      aliceblue: [240, 248, 255],
      antiquewhite: [250, 235, 215],
      aqua: [0, 255, 255],
      aquamarine: [127, 255, 212],
      azure: [240, 255, 255],
      beige: [245, 245, 220],
      bisque: [255, 228, 196],
      black: [0, 0, 0],
      blanchedalmond: [255, 235, 205],
      blue: [0, 0, 255],
      blueviolet: [138, 43, 226],
      brown: [165, 42, 42],
      burlywood: [222, 184, 135],
      cadetblue: [95, 158, 160],
      chartreuse: [127, 255, 0],
      chocolate: [210, 105, 30],
      coral: [255, 127, 80],
      cornflowerblue: [100, 149, 237],
      cornsilk: [255, 248, 220],
      crimson: [220, 20, 60],
      cyan: [0, 255, 255],
      darkblue: [0, 0, 139],
      darkcyan: [0, 139, 139],
      darkgoldenrod: [184, 134, 11],
      darkgray: [169, 169, 169],
      darkgreen: [0, 100, 0],
      darkgrey: [169, 169, 169],
      darkkhaki: [189, 183, 107],
      darkmagenta: [139, 0, 139],
      darkolivegreen: [85, 107, 47],
      darkorange: [255, 140, 0],
      darkorchid: [153, 50, 204],
      darkred: [139, 0, 0],
      darksalmon: [233, 150, 122],
      darkseagreen: [143, 188, 143],
      darkslateblue: [72, 61, 139],
      darkslategray: [47, 79, 79],
      darkslategrey: [47, 79, 79],
      darkturquoise: [0, 206, 209],
      darkviolet: [148, 0, 211],
      deeppink: [255, 20, 147],
      deepskyblue: [0, 191, 255],
      dimgray: [105, 105, 105],
      dimgrey: [105, 105, 105],
      dodgerblue: [30, 144, 255],
      firebrick: [178, 34, 34],
      floralwhite: [255, 250, 240],
      forestgreen: [34, 139, 34],
      fuchsia: [255, 0, 255],
      gainsboro: [220, 220, 220],
      ghostwhite: [248, 248, 255],
      gold: [255, 215, 0],
      goldenrod: [218, 165, 32],
      gray: [128, 128, 128],
      green: [0, 128, 0],
      greenyellow: [173, 255, 47],
      grey: [128, 128, 128],
      honeydew: [240, 255, 240],
      hotpink: [255, 105, 180],
      indianred: [205, 92, 92],
      indigo: [75, 0, 130],
      ivory: [255, 255, 240],
      khaki: [240, 230, 140],
      lavender: [230, 230, 250],
      lavenderblush: [255, 240, 245],
      lawngreen: [124, 252, 0],
      lemonchiffon: [255, 250, 205],
      lightblue: [173, 216, 230],
      lightcoral: [240, 128, 128],
      lightcyan: [224, 255, 255],
      lightgoldenrodyellow: [250, 250, 210],
      lightgray: [211, 211, 211],
      lightgreen: [144, 238, 144],
      lightgrey: [211, 211, 211],
      lightpink: [255, 182, 193],
      lightsalmon: [255, 160, 122],
      lightseagreen: [32, 178, 170],
      lightskyblue: [135, 206, 250],
      lightslategray: [119, 136, 153],
      lightslategrey: [119, 136, 153],
      lightsteelblue: [176, 196, 222],
      lightyellow: [255, 255, 224],
      lime: [0, 255, 0],
      limegreen: [50, 205, 50],
      linen: [250, 240, 230],
      magenta: [255, 0, 255],
      maroon: [128, 0, 0],
      mediumaquamarine: [102, 205, 170],
      mediumblue: [0, 0, 205],
      mediumorchid: [186, 85, 211],
      mediumpurple: [147, 112, 219],
      mediumseagreen: [60, 179, 113],
      mediumslateblue: [123, 104, 238],
      mediumspringgreen: [0, 250, 154],
      mediumturquoise: [72, 209, 204],
      mediumvioletred: [199, 21, 133],
      midnightblue: [25, 25, 112],
      mintcream: [245, 255, 250],
      mistyrose: [255, 228, 225],
      moccasin: [255, 228, 181],
      navajowhite: [255, 222, 173],
      navy: [0, 0, 128],
      oldlace: [253, 245, 230],
      olive: [128, 128, 0],
      olivedrab: [107, 142, 35],
      orange: [255, 165, 0],
      orangered: [255, 69, 0],
      orchid: [218, 112, 214],
      palegoldenrod: [238, 232, 170],
      palegreen: [152, 251, 152],
      paleturquoise: [175, 238, 238],
      palevioletred: [219, 112, 147],
      papayawhip: [255, 239, 213],
      peachpuff: [255, 218, 185],
      peru: [205, 133, 63],
      pink: [255, 192, 203],
      plum: [221, 160, 221],
      powderblue: [176, 224, 230],
      purple: [128, 0, 128],
      rebeccapurple: [102, 51, 153],
      red: [255, 0, 0],
      rosybrown: [188, 143, 143],
      royalblue: [65, 105, 225],
      saddlebrown: [139, 69, 19],
      salmon: [250, 128, 114],
      sandybrown: [244, 164, 96],
      seagreen: [46, 139, 87],
      seashell: [255, 245, 238],
      sienna: [160, 82, 45],
      silver: [192, 192, 192],
      skyblue: [135, 206, 235],
      slateblue: [106, 90, 205],
      slategray: [112, 128, 144],
      slategrey: [112, 128, 144],
      snow: [255, 250, 250],
      springgreen: [0, 255, 127],
      steelblue: [70, 130, 180],
      tan: [210, 180, 140],
      teal: [0, 128, 128],
      thistle: [216, 191, 216],
      tomato: [255, 99, 71],
      turquoise: [64, 224, 208],
      violet: [238, 130, 238],
      wheat: [245, 222, 179],
      white: [255, 255, 255],
      whitesmoke: [245, 245, 245],
      yellow: [255, 255, 0],
      yellowgreen: [154, 205, 50]
    };
    for (const key in colors) Object.freeze(colors[key]);
    color_name_default = Object.freeze(colors);
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/parseNumber.js
var parseNumber, parseNumber_default;
var init_parseNumber = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/parseNumber.js"() {
    parseNumber = (color, len) => {
      if (typeof color !== "number") return;
      if (len === 3) {
        return {
          mode: "rgb",
          r: (color >> 8 & 15 | color >> 4 & 240) / 255,
          g: (color >> 4 & 15 | color & 240) / 255,
          b: (color & 15 | color << 4 & 240) / 255
        };
      }
      if (len === 4) {
        return {
          mode: "rgb",
          r: (color >> 12 & 15 | color >> 8 & 240) / 255,
          g: (color >> 8 & 15 | color >> 4 & 240) / 255,
          b: (color >> 4 & 15 | color & 240) / 255,
          alpha: (color & 15 | color << 4 & 240) / 255
        };
      }
      if (len === 6) {
        return {
          mode: "rgb",
          r: (color >> 16 & 255) / 255,
          g: (color >> 8 & 255) / 255,
          b: (color & 255) / 255
        };
      }
      if (len === 8) {
        return {
          mode: "rgb",
          r: (color >> 24 & 255) / 255,
          g: (color >> 16 & 255) / 255,
          b: (color >> 8 & 255) / 255,
          alpha: (color & 255) / 255
        };
      }
    };
    parseNumber_default = parseNumber;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/colors/named.js
var named, named_default;
var init_named = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/colors/named.js"() {
    named = {
      aliceblue: 15792383,
      antiquewhite: 16444375,
      aqua: 65535,
      aquamarine: 8388564,
      azure: 15794175,
      beige: 16119260,
      bisque: 16770244,
      black: 0,
      blanchedalmond: 16772045,
      blue: 255,
      blueviolet: 9055202,
      brown: 10824234,
      burlywood: 14596231,
      cadetblue: 6266528,
      chartreuse: 8388352,
      chocolate: 13789470,
      coral: 16744272,
      cornflowerblue: 6591981,
      cornsilk: 16775388,
      crimson: 14423100,
      cyan: 65535,
      darkblue: 139,
      darkcyan: 35723,
      darkgoldenrod: 12092939,
      darkgray: 11119017,
      darkgreen: 25600,
      darkgrey: 11119017,
      darkkhaki: 12433259,
      darkmagenta: 9109643,
      darkolivegreen: 5597999,
      darkorange: 16747520,
      darkorchid: 10040012,
      darkred: 9109504,
      darksalmon: 15308410,
      darkseagreen: 9419919,
      darkslateblue: 4734347,
      darkslategray: 3100495,
      darkslategrey: 3100495,
      darkturquoise: 52945,
      darkviolet: 9699539,
      deeppink: 16716947,
      deepskyblue: 49151,
      dimgray: 6908265,
      dimgrey: 6908265,
      dodgerblue: 2003199,
      firebrick: 11674146,
      floralwhite: 16775920,
      forestgreen: 2263842,
      fuchsia: 16711935,
      gainsboro: 14474460,
      ghostwhite: 16316671,
      gold: 16766720,
      goldenrod: 14329120,
      gray: 8421504,
      green: 32768,
      greenyellow: 11403055,
      grey: 8421504,
      honeydew: 15794160,
      hotpink: 16738740,
      indianred: 13458524,
      indigo: 4915330,
      ivory: 16777200,
      khaki: 15787660,
      lavender: 15132410,
      lavenderblush: 16773365,
      lawngreen: 8190976,
      lemonchiffon: 16775885,
      lightblue: 11393254,
      lightcoral: 15761536,
      lightcyan: 14745599,
      lightgoldenrodyellow: 16448210,
      lightgray: 13882323,
      lightgreen: 9498256,
      lightgrey: 13882323,
      lightpink: 16758465,
      lightsalmon: 16752762,
      lightseagreen: 2142890,
      lightskyblue: 8900346,
      lightslategray: 7833753,
      lightslategrey: 7833753,
      lightsteelblue: 11584734,
      lightyellow: 16777184,
      lime: 65280,
      limegreen: 3329330,
      linen: 16445670,
      magenta: 16711935,
      maroon: 8388608,
      mediumaquamarine: 6737322,
      mediumblue: 205,
      mediumorchid: 12211667,
      mediumpurple: 9662683,
      mediumseagreen: 3978097,
      mediumslateblue: 8087790,
      mediumspringgreen: 64154,
      mediumturquoise: 4772300,
      mediumvioletred: 13047173,
      midnightblue: 1644912,
      mintcream: 16121850,
      mistyrose: 16770273,
      moccasin: 16770229,
      navajowhite: 16768685,
      navy: 128,
      oldlace: 16643558,
      olive: 8421376,
      olivedrab: 7048739,
      orange: 16753920,
      orangered: 16729344,
      orchid: 14315734,
      palegoldenrod: 15657130,
      palegreen: 10025880,
      paleturquoise: 11529966,
      palevioletred: 14381203,
      papayawhip: 16773077,
      peachpuff: 16767673,
      peru: 13468991,
      pink: 16761035,
      plum: 14524637,
      powderblue: 11591910,
      purple: 8388736,
      // Added in CSS Colors Level 4:
      // https://drafts.csswg.org/css-color/#changes-from-3
      rebeccapurple: 6697881,
      red: 16711680,
      rosybrown: 12357519,
      royalblue: 4286945,
      saddlebrown: 9127187,
      salmon: 16416882,
      sandybrown: 16032864,
      seagreen: 3050327,
      seashell: 16774638,
      sienna: 10506797,
      silver: 12632256,
      skyblue: 8900331,
      slateblue: 6970061,
      slategray: 7372944,
      slategrey: 7372944,
      snow: 16775930,
      springgreen: 65407,
      steelblue: 4620980,
      tan: 13808780,
      teal: 32896,
      thistle: 14204888,
      tomato: 16737095,
      turquoise: 4251856,
      violet: 15631086,
      wheat: 16113331,
      white: 16777215,
      whitesmoke: 16119285,
      yellow: 16776960,
      yellowgreen: 10145074
    };
    named_default = named;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/parseNamed.js
var parseNamed, parseNamed_default;
var init_parseNamed = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/parseNamed.js"() {
    init_parseNumber();
    init_named();
    parseNamed = (color) => {
      return parseNumber_default(named_default[color.toLowerCase()], 6);
    };
    parseNamed_default = parseNamed;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/parseHex.js
var hex, parseHex, parseHex_default;
var init_parseHex = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/parseHex.js"() {
    init_parseNumber();
    hex = /^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i;
    parseHex = (color) => {
      let match;
      return (match = color.match(hex)) ? parseNumber_default(parseInt(match[1], 16), match[1].length) : void 0;
    };
    parseHex_default = parseHex;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/util/regex.js
var num, num_none, per, per_none, num_per, num_per_none, hue, hue_none, c8, rx_num_per_none;
var init_regex = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/util/regex.js"() {
    num = "([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)";
    num_none = `(?:${num}|none)`;
    per = `${num}%`;
    per_none = `(?:${num}%|none)`;
    num_per = `(?:${num}%|${num})`;
    num_per_none = `(?:${num}%|${num}|none)`;
    hue = `(?:${num}(deg|grad|rad|turn)|${num})`;
    hue_none = `(?:${num}(deg|grad|rad|turn)|${num}|none)`;
    c8 = `\\s*,\\s*`;
    rx_num_per_none = new RegExp("^" + num_per_none + "$");
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/parseRgbLegacy.js
var rgb_num_old, rgb_per_old, parseRgbLegacy, parseRgbLegacy_default;
var init_parseRgbLegacy = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/parseRgbLegacy.js"() {
    init_regex();
    rgb_num_old = new RegExp(
      `^rgba?\\(\\s*${num}${c8}${num}${c8}${num}\\s*(?:,\\s*${num_per}\\s*)?\\)$`
    );
    rgb_per_old = new RegExp(
      `^rgba?\\(\\s*${per}${c8}${per}${c8}${per}\\s*(?:,\\s*${num_per}\\s*)?\\)$`
    );
    parseRgbLegacy = (color) => {
      let res = { mode: "rgb" };
      let match;
      if (match = color.match(rgb_num_old)) {
        if (match[1] !== void 0) {
          res.r = match[1] / 255;
        }
        if (match[2] !== void 0) {
          res.g = match[2] / 255;
        }
        if (match[3] !== void 0) {
          res.b = match[3] / 255;
        }
      } else if (match = color.match(rgb_per_old)) {
        if (match[1] !== void 0) {
          res.r = match[1] / 100;
        }
        if (match[2] !== void 0) {
          res.g = match[2] / 100;
        }
        if (match[3] !== void 0) {
          res.b = match[3] / 100;
        }
      } else {
        return void 0;
      }
      if (match[4] !== void 0) {
        res.alpha = Math.max(0, Math.min(1, match[4] / 100));
      } else if (match[5] !== void 0) {
        res.alpha = Math.max(0, Math.min(1, +match[5]));
      }
      return res;
    };
    parseRgbLegacy_default = parseRgbLegacy;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/_prepare.js
var prepare, prepare_default;
var init_prepare = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/_prepare.js"() {
    init_parse2();
    prepare = (color, mode) => color === void 0 ? void 0 : typeof color !== "object" ? parse_default(color) : color.mode !== void 0 ? color : mode ? { ...color, mode } : void 0;
    prepare_default = prepare;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/converter.js
var converter, converter_default;
var init_converter = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/converter.js"() {
    init_modes();
    init_prepare();
    converter = (target_mode = "rgb") => (color) => (color = prepare_default(color, target_mode)) !== void 0 ? (
      // if the color's mode corresponds to our target mode
      color.mode === target_mode ? (
        // then just return the color
        color
      ) : (
        // otherwise check to see if we have a dedicated
        // converter for the target mode
        converters[color.mode][target_mode] ? (
          // and return its result...
          converters[color.mode][target_mode](color)
        ) : (
          // ...otherwise pass through RGB as an intermediary step.
          // if the target mode is RGB...
          target_mode === "rgb" ? (
            // just return the RGB
            converters[color.mode].rgb(color)
          ) : (
            // otherwise convert color.mode -> RGB -> target_mode
            converters.rgb[target_mode](converters[color.mode].rgb(color))
          )
        )
      )
    ) : void 0;
    converter_default = converter;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/modes.js
var converters, modes, parsers, colorProfiles, identity, useMode, getMode, useParser;
var init_modes = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/modes.js"() {
    init_converter();
    converters = {};
    modes = {};
    parsers = [];
    colorProfiles = {};
    identity = (v4) => v4;
    useMode = (definition29) => {
      converters[definition29.mode] = {
        ...converters[definition29.mode],
        ...definition29.toMode
      };
      Object.keys(definition29.fromMode || {}).forEach((k5) => {
        if (!converters[k5]) {
          converters[k5] = {};
        }
        converters[k5][definition29.mode] = definition29.fromMode[k5];
      });
      if (!definition29.ranges) {
        definition29.ranges = {};
      }
      if (!definition29.difference) {
        definition29.difference = {};
      }
      definition29.channels.forEach((channel) => {
        if (definition29.ranges[channel] === void 0) {
          definition29.ranges[channel] = [0, 1];
        }
        if (!definition29.interpolate[channel]) {
          throw new Error(`Missing interpolator for: ${channel}`);
        }
        if (typeof definition29.interpolate[channel] === "function") {
          definition29.interpolate[channel] = {
            use: definition29.interpolate[channel]
          };
        }
        if (!definition29.interpolate[channel].fixup) {
          definition29.interpolate[channel].fixup = identity;
        }
      });
      modes[definition29.mode] = definition29;
      (definition29.parse || []).forEach((parser) => {
        useParser(parser, definition29.mode);
      });
      return converter_default(definition29.mode);
    };
    getMode = (mode) => modes[mode];
    useParser = (parser, mode) => {
      if (typeof parser === "string") {
        if (!mode) {
          throw new Error(`'mode' required when 'parser' is a string`);
        }
        colorProfiles[parser] = mode;
      } else if (typeof parser === "function") {
        if (parsers.indexOf(parser) < 0) {
          parsers.push(parser);
        }
      }
    };
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/parse.js
function is_num(chars) {
  let ch = chars[_i];
  let ch1 = chars[_i + 1];
  if (ch === "-" || ch === "+") {
    return /\d/.test(ch1) || ch1 === "." && /\d/.test(chars[_i + 2]);
  }
  if (ch === ".") {
    return /\d/.test(ch1);
  }
  return /\d/.test(ch);
}
function is_ident(chars) {
  if (_i >= chars.length) {
    return false;
  }
  let ch = chars[_i];
  if (IdentStartCodePoint.test(ch)) {
    return true;
  }
  if (ch === "-") {
    if (chars.length - _i < 2) {
      return false;
    }
    let ch1 = chars[_i + 1];
    if (ch1 === "-" || IdentStartCodePoint.test(ch1)) {
      return true;
    }
    return false;
  }
  return false;
}
function num2(chars) {
  let value = "";
  if (chars[_i] === "-" || chars[_i] === "+") {
    value += chars[_i++];
  }
  value += digits(chars);
  if (chars[_i] === "." && /\d/.test(chars[_i + 1])) {
    value += chars[_i++] + digits(chars);
  }
  if (chars[_i] === "e" || chars[_i] === "E") {
    if ((chars[_i + 1] === "-" || chars[_i + 1] === "+") && /\d/.test(chars[_i + 2])) {
      value += chars[_i++] + chars[_i++] + digits(chars);
    } else if (/\d/.test(chars[_i + 1])) {
      value += chars[_i++] + digits(chars);
    }
  }
  if (is_ident(chars)) {
    let id = ident(chars);
    if (id === "deg" || id === "rad" || id === "turn" || id === "grad") {
      return { type: Tok.Hue, value: value * huenits[id] };
    }
    return void 0;
  }
  if (chars[_i] === "%") {
    _i++;
    return { type: Tok.Percentage, value: +value };
  }
  return { type: Tok.Number, value: +value };
}
function digits(chars) {
  let v4 = "";
  while (/\d/.test(chars[_i])) {
    v4 += chars[_i++];
  }
  return v4;
}
function ident(chars) {
  let v4 = "";
  while (_i < chars.length && IdentCodePoint.test(chars[_i])) {
    v4 += chars[_i++];
  }
  return v4;
}
function identlike(chars) {
  let v4 = ident(chars);
  if (chars[_i] === "(") {
    _i++;
    return { type: Tok.Function, value: v4 };
  }
  if (v4 === "none") {
    return { type: Tok.None, value: void 0 };
  }
  return { type: Tok.Ident, value: v4 };
}
function tokenize(str = "") {
  let chars = str.trim();
  let tokens = [];
  let ch;
  _i = 0;
  while (_i < chars.length) {
    ch = chars[_i++];
    if (ch === "\n" || ch === "	" || ch === " ") {
      while (_i < chars.length && (chars[_i] === "\n" || chars[_i] === "	" || chars[_i] === " ")) {
        _i++;
      }
      continue;
    }
    if (ch === ",") {
      return void 0;
    }
    if (ch === ")") {
      tokens.push({ type: Tok.ParenClose });
      continue;
    }
    if (ch === "+") {
      _i--;
      if (is_num(chars)) {
        tokens.push(num2(chars));
        continue;
      }
      return void 0;
    }
    if (ch === "-") {
      _i--;
      if (is_num(chars)) {
        tokens.push(num2(chars));
        continue;
      }
      if (is_ident(chars)) {
        tokens.push({ type: Tok.Ident, value: ident(chars) });
        continue;
      }
      return void 0;
    }
    if (ch === ".") {
      _i--;
      if (is_num(chars)) {
        tokens.push(num2(chars));
        continue;
      }
      return void 0;
    }
    if (ch === "/") {
      while (_i < chars.length && (chars[_i] === "\n" || chars[_i] === "	" || chars[_i] === " ")) {
        _i++;
      }
      let alpha;
      if (is_num(chars)) {
        alpha = num2(chars);
        if (alpha.type !== Tok.Hue) {
          tokens.push({ type: Tok.Alpha, value: alpha });
          continue;
        }
      }
      if (is_ident(chars)) {
        if (ident(chars) === "none") {
          tokens.push({
            type: Tok.Alpha,
            value: { type: Tok.None, value: void 0 }
          });
          continue;
        }
      }
      return void 0;
    }
    if (/\d/.test(ch)) {
      _i--;
      tokens.push(num2(chars));
      continue;
    }
    if (IdentStartCodePoint.test(ch)) {
      _i--;
      tokens.push(identlike(chars));
      continue;
    }
    return void 0;
  }
  return tokens;
}
function parseColorSyntax(tokens) {
  tokens._i = 0;
  let token = tokens[tokens._i++];
  if (!token || token.type !== Tok.Function || token.value !== "color") {
    return void 0;
  }
  token = tokens[tokens._i++];
  if (token.type !== Tok.Ident) {
    return void 0;
  }
  const mode = colorProfiles[token.value];
  if (!mode) {
    return void 0;
  }
  const res = { mode };
  const coords = consumeCoords(tokens, false);
  if (!coords) {
    return void 0;
  }
  const channels = getMode(mode).channels;
  for (let ii = 0, c9, ch; ii < channels.length; ii++) {
    c9 = coords[ii];
    ch = channels[ii];
    if (c9.type !== Tok.None) {
      res[ch] = c9.type === Tok.Number ? c9.value : c9.value / 100;
      if (ch === "alpha") {
        res[ch] = Math.max(0, Math.min(1, res[ch]));
      }
    }
  }
  return res;
}
function consumeCoords(tokens, includeHue) {
  const coords = [];
  let token;
  while (tokens._i < tokens.length) {
    token = tokens[tokens._i++];
    if (token.type === Tok.None || token.type === Tok.Number || token.type === Tok.Alpha || token.type === Tok.Percentage || includeHue && token.type === Tok.Hue) {
      coords.push(token);
      continue;
    }
    if (token.type === Tok.ParenClose) {
      if (tokens._i < tokens.length) {
        return void 0;
      }
      continue;
    }
    return void 0;
  }
  if (coords.length < 3 || coords.length > 4) {
    return void 0;
  }
  if (coords.length === 4) {
    if (coords[3].type !== Tok.Alpha) {
      return void 0;
    }
    coords[3] = coords[3].value;
  }
  if (coords.length === 3) {
    coords.push({ type: Tok.None, value: void 0 });
  }
  return coords.every((c9) => c9.type !== Tok.Alpha) ? coords : void 0;
}
function parseModernSyntax(tokens, includeHue) {
  tokens._i = 0;
  let token = tokens[tokens._i++];
  if (!token || token.type !== Tok.Function) {
    return void 0;
  }
  let coords = consumeCoords(tokens, includeHue);
  if (!coords) {
    return void 0;
  }
  coords.unshift(token.value);
  return coords;
}
var IdentStartCodePoint, IdentCodePoint, Tok, _i, huenits, parse, parse_default;
var init_parse2 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/parse.js"() {
    init_modes();
    IdentStartCodePoint = /[^\x00-\x7F]|[a-zA-Z_]/;
    IdentCodePoint = /[^\x00-\x7F]|[-\w]/;
    Tok = {
      Function: "function",
      Ident: "ident",
      Number: "number",
      Percentage: "percentage",
      ParenClose: ")",
      None: "none",
      Hue: "hue",
      Alpha: "alpha"
    };
    _i = 0;
    huenits = {
      deg: 1,
      rad: 180 / Math.PI,
      grad: 9 / 10,
      turn: 360
    };
    parse = (color) => {
      if (typeof color !== "string") {
        return void 0;
      }
      const tokens = tokenize(color);
      const parsed = tokens ? parseModernSyntax(tokens, true) : void 0;
      let result = void 0;
      let i10 = 0;
      let len = parsers.length;
      while (i10 < len) {
        if ((result = parsers[i10++](color, parsed)) !== void 0) {
          return result;
        }
      }
      return tokens ? parseColorSyntax(tokens) : void 0;
    };
    parse_default = parse;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/parseRgb.js
function parseRgb(color, parsed) {
  if (!parsed || parsed[0] !== "rgb" && parsed[0] !== "rgba") {
    return void 0;
  }
  const res = { mode: "rgb" };
  const [, r11, g3, b4, alpha] = parsed;
  if (r11.type === Tok.Hue || g3.type === Tok.Hue || b4.type === Tok.Hue) {
    return void 0;
  }
  if (r11.type !== Tok.None) {
    res.r = r11.type === Tok.Number ? r11.value / 255 : r11.value / 100;
  }
  if (g3.type !== Tok.None) {
    res.g = g3.type === Tok.Number ? g3.value / 255 : g3.value / 100;
  }
  if (b4.type !== Tok.None) {
    res.b = b4.type === Tok.Number ? b4.value / 255 : b4.value / 100;
  }
  if (alpha.type !== Tok.None) {
    res.alpha = Math.min(
      1,
      Math.max(
        0,
        alpha.type === Tok.Number ? alpha.value : alpha.value / 100
      )
    );
  }
  return res;
}
var parseRgb_default;
var init_parseRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/parseRgb.js"() {
    init_parse2();
    parseRgb_default = parseRgb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/parseTransparent.js
var parseTransparent, parseTransparent_default;
var init_parseTransparent = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/parseTransparent.js"() {
    parseTransparent = (c9) => c9 === "transparent" ? { mode: "rgb", r: 0, g: 0, b: 0, alpha: 0 } : void 0;
    parseTransparent_default = parseTransparent;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/interpolate/lerp.js
var lerp;
var init_lerp = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/interpolate/lerp.js"() {
    lerp = (a4, b4, t8) => a4 + t8 * (b4 - a4);
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/interpolate/piecewise.js
var get_classes, interpolatorPiecewise;
var init_piecewise = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/interpolate/piecewise.js"() {
    get_classes = (arr) => {
      let classes = [];
      for (let i10 = 0; i10 < arr.length - 1; i10++) {
        let a4 = arr[i10];
        let b4 = arr[i10 + 1];
        if (a4 === void 0 && b4 === void 0) {
          classes.push(void 0);
        } else if (a4 !== void 0 && b4 !== void 0) {
          classes.push([a4, b4]);
        } else {
          classes.push(a4 !== void 0 ? [a4, a4] : [b4, b4]);
        }
      }
      return classes;
    };
    interpolatorPiecewise = (interpolator) => (arr) => {
      let classes = get_classes(arr);
      return (t8) => {
        let cls = t8 * classes.length;
        let idx = t8 >= 1 ? classes.length - 1 : Math.max(Math.floor(cls), 0);
        let pair = classes[idx];
        return pair === void 0 ? void 0 : interpolator(pair[0], pair[1], cls - idx);
      };
    };
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/interpolate/linear.js
var interpolatorLinear;
var init_linear = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/interpolate/linear.js"() {
    init_lerp();
    init_piecewise();
    interpolatorLinear = interpolatorPiecewise(lerp);
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/fixup/alpha.js
var fixupAlpha;
var init_alpha = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/fixup/alpha.js"() {
    fixupAlpha = (arr) => {
      let some_defined = false;
      let res = arr.map((v4) => {
        if (v4 !== void 0) {
          some_defined = true;
          return v4;
        }
        return 1;
      });
      return some_defined ? res : arr;
    };
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/definition.js
var definition, definition_default;
var init_definition = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rgb/definition.js"() {
    init_parseNamed();
    init_parseHex();
    init_parseRgbLegacy();
    init_parseRgb();
    init_parseTransparent();
    init_linear();
    init_alpha();
    definition = {
      mode: "rgb",
      channels: ["r", "g", "b", "alpha"],
      parse: [
        parseRgb_default,
        parseHex_default,
        parseRgbLegacy_default,
        parseNamed_default,
        parseTransparent_default,
        "srgb"
      ],
      serialize: "srgb",
      interpolate: {
        r: interpolatorLinear,
        g: interpolatorLinear,
        b: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      },
      gamut: true,
      white: { r: 1, g: 1, b: 1 },
      black: { r: 0, g: 0, b: 0 }
    };
    definition_default = definition;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/a98/convertA98ToXyz65.js
var linearize, convertA98ToXyz65, convertA98ToXyz65_default;
var init_convertA98ToXyz65 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/a98/convertA98ToXyz65.js"() {
    linearize = (v4 = 0) => Math.pow(Math.abs(v4), 563 / 256) * Math.sign(v4);
    convertA98ToXyz65 = (a982) => {
      let r11 = linearize(a982.r);
      let g3 = linearize(a982.g);
      let b4 = linearize(a982.b);
      let res = {
        mode: "xyz65",
        x: 0.5766690429101305 * r11 + 0.1855582379065463 * g3 + 0.1882286462349947 * b4,
        y: 0.297344975250536 * r11 + 0.6273635662554661 * g3 + 0.0752914584939979 * b4,
        z: 0.0270313613864123 * r11 + 0.0706888525358272 * g3 + 0.9913375368376386 * b4
      };
      if (a982.alpha !== void 0) {
        res.alpha = a982.alpha;
      }
      return res;
    };
    convertA98ToXyz65_default = convertA98ToXyz65;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/a98/convertXyz65ToA98.js
var gamma, convertXyz65ToA98, convertXyz65ToA98_default;
var init_convertXyz65ToA98 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/a98/convertXyz65ToA98.js"() {
    gamma = (v4) => Math.pow(Math.abs(v4), 256 / 563) * Math.sign(v4);
    convertXyz65ToA98 = ({ x: x3, y: y4, z: z2, alpha }) => {
      if (x3 === void 0) x3 = 0;
      if (y4 === void 0) y4 = 0;
      if (z2 === void 0) z2 = 0;
      let res = {
        mode: "a98",
        r: gamma(
          x3 * 2.0415879038107465 - y4 * 0.5650069742788597 - 0.3447313507783297 * z2
        ),
        g: gamma(
          x3 * -0.9692436362808798 + y4 * 1.8759675015077206 + 0.0415550574071756 * z2
        ),
        b: gamma(
          x3 * 0.0134442806320312 - y4 * 0.1183623922310184 + 1.0151749943912058 * z2
        )
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertXyz65ToA98_default = convertXyz65ToA98;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lrgb/convertRgbToLrgb.js
var fn, convertRgbToLrgb, convertRgbToLrgb_default;
var init_convertRgbToLrgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lrgb/convertRgbToLrgb.js"() {
    fn = (c9 = 0) => {
      const abs2 = Math.abs(c9);
      if (abs2 <= 0.04045) {
        return c9 / 12.92;
      }
      return (Math.sign(c9) || 1) * Math.pow((abs2 + 0.055) / 1.055, 2.4);
    };
    convertRgbToLrgb = ({ r: r11, g: g3, b: b4, alpha }) => {
      let res = {
        mode: "lrgb",
        r: fn(r11),
        g: fn(g3),
        b: fn(b4)
      };
      if (alpha !== void 0) res.alpha = alpha;
      return res;
    };
    convertRgbToLrgb_default = convertRgbToLrgb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz65/convertRgbToXyz65.js
var convertRgbToXyz65, convertRgbToXyz65_default;
var init_convertRgbToXyz65 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz65/convertRgbToXyz65.js"() {
    init_convertRgbToLrgb();
    convertRgbToXyz65 = (rgb3) => {
      let { r: r11, g: g3, b: b4, alpha } = convertRgbToLrgb_default(rgb3);
      let res = {
        mode: "xyz65",
        x: 0.4123907992659593 * r11 + 0.357584339383878 * g3 + 0.1804807884018343 * b4,
        y: 0.2126390058715102 * r11 + 0.715168678767756 * g3 + 0.0721923153607337 * b4,
        z: 0.0193308187155918 * r11 + 0.119194779794626 * g3 + 0.9505321522496607 * b4
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertRgbToXyz65_default = convertRgbToXyz65;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lrgb/convertLrgbToRgb.js
var fn2, convertLrgbToRgb, convertLrgbToRgb_default;
var init_convertLrgbToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lrgb/convertLrgbToRgb.js"() {
    fn2 = (c9 = 0) => {
      const abs2 = Math.abs(c9);
      if (abs2 > 31308e-7) {
        return (Math.sign(c9) || 1) * (1.055 * Math.pow(abs2, 1 / 2.4) - 0.055);
      }
      return c9 * 12.92;
    };
    convertLrgbToRgb = ({ r: r11, g: g3, b: b4, alpha }, mode = "rgb") => {
      let res = {
        mode,
        r: fn2(r11),
        g: fn2(g3),
        b: fn2(b4)
      };
      if (alpha !== void 0) res.alpha = alpha;
      return res;
    };
    convertLrgbToRgb_default = convertLrgbToRgb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz65/convertXyz65ToRgb.js
var convertXyz65ToRgb, convertXyz65ToRgb_default;
var init_convertXyz65ToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz65/convertXyz65ToRgb.js"() {
    init_convertLrgbToRgb();
    convertXyz65ToRgb = ({ x: x3, y: y4, z: z2, alpha }) => {
      if (x3 === void 0) x3 = 0;
      if (y4 === void 0) y4 = 0;
      if (z2 === void 0) z2 = 0;
      let res = convertLrgbToRgb_default({
        r: x3 * 3.2409699419045226 - y4 * 1.537383177570094 - 0.4986107602930034 * z2,
        g: x3 * -0.9692436362808796 + y4 * 1.8759675015077204 + 0.0415550574071756 * z2,
        b: x3 * 0.0556300796969936 - y4 * 0.2039769588889765 + 1.0569715142428784 * z2
      });
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertXyz65ToRgb_default = convertXyz65ToRgb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/a98/definition.js
var definition2, definition_default2;
var init_definition2 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/a98/definition.js"() {
    init_definition();
    init_convertA98ToXyz65();
    init_convertXyz65ToA98();
    init_convertRgbToXyz65();
    init_convertXyz65ToRgb();
    definition2 = {
      ...definition_default,
      mode: "a98",
      parse: ["a98-rgb"],
      serialize: "a98-rgb",
      fromMode: {
        rgb: (color) => convertXyz65ToA98_default(convertRgbToXyz65_default(color)),
        xyz65: convertXyz65ToA98_default
      },
      toMode: {
        rgb: (color) => convertXyz65ToRgb_default(convertA98ToXyz65_default(color)),
        xyz65: convertA98ToXyz65_default
      }
    };
    definition_default2 = definition2;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/util/normalizeHue.js
var normalizeHue, normalizeHue_default;
var init_normalizeHue = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/util/normalizeHue.js"() {
    normalizeHue = (hue3) => (hue3 = hue3 % 360) < 0 ? hue3 + 360 : hue3;
    normalizeHue_default = normalizeHue;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/fixup/hue.js
var hue2, fixupHueShorter;
var init_hue = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/fixup/hue.js"() {
    init_normalizeHue();
    hue2 = (hues, fn5) => {
      return hues.map((hue3, idx, arr) => {
        if (hue3 === void 0) {
          return hue3;
        }
        let normalized = normalizeHue_default(hue3);
        if (idx === 0 || hues[idx - 1] === void 0) {
          return normalized;
        }
        return fn5(normalized - normalizeHue_default(arr[idx - 1]));
      }).reduce((acc, curr) => {
        if (!acc.length || curr === void 0 || acc[acc.length - 1] === void 0) {
          acc.push(curr);
          return acc;
        }
        acc.push(curr + acc[acc.length - 1]);
        return acc;
      }, []);
    };
    fixupHueShorter = (arr) => hue2(arr, (d4) => Math.abs(d4) <= 180 ? d4 : d4 - 360 * Math.sign(d4));
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/cubehelix/constants.js
var M3, degToRad, radToDeg;
var init_constants3 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/cubehelix/constants.js"() {
    M3 = [-0.14861, 1.78277, -0.29227, -0.90649, 1.97294, 0];
    degToRad = Math.PI / 180;
    radToDeg = 180 / Math.PI;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/cubehelix/convertRgbToCubehelix.js
var DE, BE, BCAD, convertRgbToCubehelix, convertRgbToCubehelix_default;
var init_convertRgbToCubehelix = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/cubehelix/convertRgbToCubehelix.js"() {
    init_constants3();
    DE = M3[3] * M3[4];
    BE = M3[1] * M3[4];
    BCAD = M3[1] * M3[2] - M3[0] * M3[3];
    convertRgbToCubehelix = ({ r: r11, g: g3, b: b4, alpha }) => {
      if (r11 === void 0) r11 = 0;
      if (g3 === void 0) g3 = 0;
      if (b4 === void 0) b4 = 0;
      let l4 = (BCAD * b4 + r11 * DE - g3 * BE) / (BCAD + DE - BE);
      let x3 = b4 - l4;
      let y4 = (M3[4] * (g3 - l4) - M3[2] * x3) / M3[3];
      let res = {
        mode: "cubehelix",
        l: l4,
        s: l4 === 0 || l4 === 1 ? void 0 : Math.sqrt(x3 * x3 + y4 * y4) / (M3[4] * l4 * (1 - l4))
      };
      if (res.s) res.h = Math.atan2(y4, x3) * radToDeg - 120;
      if (alpha !== void 0) res.alpha = alpha;
      return res;
    };
    convertRgbToCubehelix_default = convertRgbToCubehelix;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/cubehelix/convertCubehelixToRgb.js
var convertCubehelixToRgb, convertCubehelixToRgb_default;
var init_convertCubehelixToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/cubehelix/convertCubehelixToRgb.js"() {
    init_constants3();
    convertCubehelixToRgb = ({ h: h7, s: s9, l: l4, alpha }) => {
      let res = { mode: "rgb" };
      h7 = (h7 === void 0 ? 0 : h7 + 120) * degToRad;
      if (l4 === void 0) l4 = 0;
      let amp = s9 === void 0 ? 0 : s9 * l4 * (1 - l4);
      let cosh = Math.cos(h7);
      let sinh = Math.sin(h7);
      res.r = l4 + amp * (M3[0] * cosh + M3[1] * sinh);
      res.g = l4 + amp * (M3[2] * cosh + M3[3] * sinh);
      res.b = l4 + amp * (M3[4] * cosh + M3[5] * sinh);
      if (alpha !== void 0) res.alpha = alpha;
      return res;
    };
    convertCubehelixToRgb_default = convertCubehelixToRgb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/difference.js
var differenceHueSaturation, differenceHueNaive, differenceHueChroma;
var init_difference = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/difference.js"() {
    init_normalizeHue();
    differenceHueSaturation = (std, smp) => {
      if (std.h === void 0 || smp.h === void 0 || !std.s || !smp.s) {
        return 0;
      }
      let std_h = normalizeHue_default(std.h);
      let smp_h = normalizeHue_default(smp.h);
      let dH = Math.sin((smp_h - std_h + 360) / 2 * Math.PI / 180);
      return 2 * Math.sqrt(std.s * smp.s) * dH;
    };
    differenceHueNaive = (std, smp) => {
      if (std.h === void 0 || smp.h === void 0) {
        return 0;
      }
      let std_h = normalizeHue_default(std.h);
      let smp_h = normalizeHue_default(smp.h);
      if (Math.abs(smp_h - std_h) > 180) {
        return std_h - (smp_h - 360 * Math.sign(smp_h - std_h));
      }
      return smp_h - std_h;
    };
    differenceHueChroma = (std, smp) => {
      if (std.h === void 0 || smp.h === void 0 || !std.c || !smp.c) {
        return 0;
      }
      let std_h = normalizeHue_default(std.h);
      let smp_h = normalizeHue_default(smp.h);
      let dH = Math.sin((smp_h - std_h + 360) / 2 * Math.PI / 180);
      return 2 * Math.sqrt(std.c * smp.c) * dH;
    };
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/average.js
var averageAngle;
var init_average = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/average.js"() {
    averageAngle = (val) => {
      let sum = val.reduce(
        (sum2, val2) => {
          if (val2 !== void 0) {
            let rad = val2 * Math.PI / 180;
            sum2.sin += Math.sin(rad);
            sum2.cos += Math.cos(rad);
          }
          return sum2;
        },
        { sin: 0, cos: 0 }
      );
      let angle = Math.atan2(sum.sin, sum.cos) * 180 / Math.PI;
      return angle < 0 ? 360 + angle : angle;
    };
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/cubehelix/definition.js
var definition3, definition_default3;
var init_definition3 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/cubehelix/definition.js"() {
    init_hue();
    init_alpha();
    init_linear();
    init_convertRgbToCubehelix();
    init_convertCubehelixToRgb();
    init_difference();
    init_average();
    definition3 = {
      mode: "cubehelix",
      channels: ["h", "s", "l", "alpha"],
      parse: ["--cubehelix"],
      serialize: "--cubehelix",
      ranges: {
        h: [0, 360],
        s: [0, 4.614],
        l: [0, 1]
      },
      fromMode: {
        rgb: convertRgbToCubehelix_default
      },
      toMode: {
        rgb: convertCubehelixToRgb_default
      },
      interpolate: {
        h: {
          use: interpolatorLinear,
          fixup: fixupHueShorter
        },
        s: interpolatorLinear,
        l: interpolatorLinear,
        alpha: {
          use: interpolatorLinear,
          fixup: fixupAlpha
        }
      },
      difference: {
        h: differenceHueSaturation
      },
      average: {
        h: averageAngle
      }
    };
    definition_default3 = definition3;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lch/convertLabToLch.js
var convertLabToLch, convertLabToLch_default;
var init_convertLabToLch = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lch/convertLabToLch.js"() {
    init_normalizeHue();
    convertLabToLch = ({ l: l4, a: a4, b: b4, alpha }, mode = "lch") => {
      if (a4 === void 0) a4 = 0;
      if (b4 === void 0) b4 = 0;
      let c9 = Math.sqrt(a4 * a4 + b4 * b4);
      let res = { mode, l: l4, c: c9 };
      if (c9) res.h = normalizeHue_default(Math.atan2(b4, a4) * 180 / Math.PI);
      if (alpha !== void 0) res.alpha = alpha;
      return res;
    };
    convertLabToLch_default = convertLabToLch;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lch/convertLchToLab.js
var convertLchToLab, convertLchToLab_default;
var init_convertLchToLab = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lch/convertLchToLab.js"() {
    convertLchToLab = ({ l: l4, c: c9, h: h7, alpha }, mode = "lab") => {
      if (h7 === void 0) h7 = 0;
      let res = {
        mode,
        l: l4,
        a: c9 ? c9 * Math.cos(h7 / 180 * Math.PI) : 0,
        b: c9 ? c9 * Math.sin(h7 / 180 * Math.PI) : 0
      };
      if (alpha !== void 0) res.alpha = alpha;
      return res;
    };
    convertLchToLab_default = convertLchToLab;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz65/constants.js
var k2, e10;
var init_constants4 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz65/constants.js"() {
    k2 = Math.pow(29, 3) / Math.pow(3, 3);
    e10 = Math.pow(6, 3) / Math.pow(29, 3);
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/constants.js
var D50, D65, k3, e11;
var init_constants5 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/constants.js"() {
    D50 = {
      X: 0.3457 / 0.3585,
      Y: 1,
      Z: (1 - 0.3457 - 0.3585) / 0.3585
    };
    D65 = {
      X: 0.3127 / 0.329,
      Y: 1,
      Z: (1 - 0.3127 - 0.329) / 0.329
    };
    k3 = Math.pow(29, 3) / Math.pow(3, 3);
    e11 = Math.pow(6, 3) / Math.pow(29, 3);
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab65/convertLab65ToXyz65.js
var fn3, convertLab65ToXyz65, convertLab65ToXyz65_default;
var init_convertLab65ToXyz65 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab65/convertLab65ToXyz65.js"() {
    init_constants4();
    init_constants5();
    fn3 = (v4) => Math.pow(v4, 3) > e10 ? Math.pow(v4, 3) : (116 * v4 - 16) / k2;
    convertLab65ToXyz65 = ({ l: l4, a: a4, b: b4, alpha }) => {
      if (l4 === void 0) l4 = 0;
      if (a4 === void 0) a4 = 0;
      if (b4 === void 0) b4 = 0;
      let fy = (l4 + 16) / 116;
      let fx = a4 / 500 + fy;
      let fz = fy - b4 / 200;
      let res = {
        mode: "xyz65",
        x: fn3(fx) * D65.X,
        y: fn3(fy) * D65.Y,
        z: fn3(fz) * D65.Z
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertLab65ToXyz65_default = convertLab65ToXyz65;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab65/convertLab65ToRgb.js
var convertLab65ToRgb, convertLab65ToRgb_default;
var init_convertLab65ToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab65/convertLab65ToRgb.js"() {
    init_convertLab65ToXyz65();
    init_convertXyz65ToRgb();
    convertLab65ToRgb = (lab2) => convertXyz65ToRgb_default(convertLab65ToXyz65_default(lab2));
    convertLab65ToRgb_default = convertLab65ToRgb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab65/convertXyz65ToLab65.js
var f5, convertXyz65ToLab65, convertXyz65ToLab65_default;
var init_convertXyz65ToLab65 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab65/convertXyz65ToLab65.js"() {
    init_constants4();
    init_constants5();
    f5 = (value) => value > e10 ? Math.cbrt(value) : (k2 * value + 16) / 116;
    convertXyz65ToLab65 = ({ x: x3, y: y4, z: z2, alpha }) => {
      if (x3 === void 0) x3 = 0;
      if (y4 === void 0) y4 = 0;
      if (z2 === void 0) z2 = 0;
      let f0 = f5(x3 / D65.X);
      let f1 = f5(y4 / D65.Y);
      let f22 = f5(z2 / D65.Z);
      let res = {
        mode: "lab65",
        l: 116 * f1 - 16,
        a: 500 * (f0 - f1),
        b: 200 * (f1 - f22)
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertXyz65ToLab65_default = convertXyz65ToLab65;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab65/convertRgbToLab65.js
var convertRgbToLab65, convertRgbToLab65_default;
var init_convertRgbToLab65 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab65/convertRgbToLab65.js"() {
    init_convertRgbToXyz65();
    init_convertXyz65ToLab65();
    convertRgbToLab65 = (rgb3) => {
      let res = convertXyz65ToLab65_default(convertRgbToXyz65_default(rgb3));
      if (rgb3.r === rgb3.b && rgb3.b === rgb3.g) {
        res.a = res.b = 0;
      }
      return res;
    };
    convertRgbToLab65_default = convertRgbToLab65;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/dlch/constants.js
var kE, kCH, \u03B8, cos\u03B8, sin\u03B8, factor;
var init_constants6 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/dlch/constants.js"() {
    kE = 1;
    kCH = 1;
    \u03B8 = 26 / 180 * Math.PI;
    cos\u03B8 = Math.cos(\u03B8);
    sin\u03B8 = Math.sin(\u03B8);
    factor = 100 / Math.log(139 / 100);
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/dlch/convertDlchToLab65.js
var convertDlchToLab65, convertDlchToLab65_default;
var init_convertDlchToLab65 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/dlch/convertDlchToLab65.js"() {
    init_constants6();
    convertDlchToLab65 = ({ l: l4, c: c9, h: h7, alpha }) => {
      if (l4 === void 0) l4 = 0;
      if (c9 === void 0) c9 = 0;
      if (h7 === void 0) h7 = 0;
      let res = {
        mode: "lab65",
        l: (Math.exp(l4 * kE / factor) - 1) / 39e-4
      };
      let G = (Math.exp(0.0435 * c9 * kCH * kE) - 1) / 0.075;
      let e14 = G * Math.cos(h7 / 180 * Math.PI - \u03B8);
      let f7 = G * Math.sin(h7 / 180 * Math.PI - \u03B8);
      res.a = e14 * cos\u03B8 - f7 / 0.83 * sin\u03B8;
      res.b = e14 * sin\u03B8 + f7 / 0.83 * cos\u03B8;
      if (alpha !== void 0) res.alpha = alpha;
      return res;
    };
    convertDlchToLab65_default = convertDlchToLab65;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/dlch/convertLab65ToDlch.js
var convertLab65ToDlch, convertLab65ToDlch_default;
var init_convertLab65ToDlch = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/dlch/convertLab65ToDlch.js"() {
    init_constants6();
    init_normalizeHue();
    convertLab65ToDlch = ({ l: l4, a: a4, b: b4, alpha }) => {
      if (l4 === void 0) l4 = 0;
      if (a4 === void 0) a4 = 0;
      if (b4 === void 0) b4 = 0;
      let e14 = a4 * cos\u03B8 + b4 * sin\u03B8;
      let f7 = 0.83 * (b4 * cos\u03B8 - a4 * sin\u03B8);
      let G = Math.sqrt(e14 * e14 + f7 * f7);
      let res = {
        mode: "dlch",
        l: factor / kE * Math.log(1 + 39e-4 * l4),
        c: Math.log(1 + 0.075 * G) / (0.0435 * kCH * kE)
      };
      if (res.c) {
        res.h = normalizeHue_default((Math.atan2(f7, e14) + \u03B8) / Math.PI * 180);
      }
      if (alpha !== void 0) res.alpha = alpha;
      return res;
    };
    convertLab65ToDlch_default = convertLab65ToDlch;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/dlab/definition.js
var convertDlabToLab65, convertLab65ToDlab, definition4, definition_default4;
var init_definition4 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/dlab/definition.js"() {
    init_convertLabToLch();
    init_convertLchToLab();
    init_convertLab65ToRgb();
    init_convertRgbToLab65();
    init_convertDlchToLab65();
    init_convertLab65ToDlch();
    init_linear();
    init_alpha();
    convertDlabToLab65 = (c9) => convertDlchToLab65_default(convertLabToLch_default(c9, "dlch"));
    convertLab65ToDlab = (c9) => convertLchToLab_default(convertLab65ToDlch_default(c9), "dlab");
    definition4 = {
      mode: "dlab",
      parse: ["--din99o-lab"],
      serialize: "--din99o-lab",
      toMode: {
        lab65: convertDlabToLab65,
        rgb: (c9) => convertLab65ToRgb_default(convertDlabToLab65(c9))
      },
      fromMode: {
        lab65: convertLab65ToDlab,
        rgb: (c9) => convertLab65ToDlab(convertRgbToLab65_default(c9))
      },
      channels: ["l", "a", "b", "alpha"],
      ranges: {
        l: [0, 100],
        a: [-40.09, 45.501],
        b: [-40.469, 44.344]
      },
      interpolate: {
        l: interpolatorLinear,
        a: interpolatorLinear,
        b: interpolatorLinear,
        alpha: {
          use: interpolatorLinear,
          fixup: fixupAlpha
        }
      }
    };
    definition_default4 = definition4;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/dlch/definition.js
var definition5, definition_default5;
var init_definition5 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/dlch/definition.js"() {
    init_convertLabToLch();
    init_convertLchToLab();
    init_convertDlchToLab65();
    init_convertLab65ToDlch();
    init_convertLab65ToRgb();
    init_convertRgbToLab65();
    init_hue();
    init_alpha();
    init_linear();
    init_difference();
    init_average();
    definition5 = {
      mode: "dlch",
      parse: ["--din99o-lch"],
      serialize: "--din99o-lch",
      toMode: {
        lab65: convertDlchToLab65_default,
        dlab: (c9) => convertLchToLab_default(c9, "dlab"),
        rgb: (c9) => convertLab65ToRgb_default(convertDlchToLab65_default(c9))
      },
      fromMode: {
        lab65: convertLab65ToDlch_default,
        dlab: (c9) => convertLabToLch_default(c9, "dlch"),
        rgb: (c9) => convertLab65ToDlch_default(convertRgbToLab65_default(c9))
      },
      channels: ["l", "c", "h", "alpha"],
      ranges: {
        l: [0, 100],
        c: [0, 51.484],
        h: [0, 360]
      },
      interpolate: {
        l: interpolatorLinear,
        c: interpolatorLinear,
        h: {
          use: interpolatorLinear,
          fixup: fixupHueShorter
        },
        alpha: {
          use: interpolatorLinear,
          fixup: fixupAlpha
        }
      },
      difference: {
        h: differenceHueChroma
      },
      average: {
        h: averageAngle
      }
    };
    definition_default5 = definition5;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsi/convertHsiToRgb.js
function convertHsiToRgb({ h: h7, s: s9, i: i10, alpha }) {
  h7 = normalizeHue_default(h7 !== void 0 ? h7 : 0);
  if (s9 === void 0) s9 = 0;
  if (i10 === void 0) i10 = 0;
  let f7 = Math.abs(h7 / 60 % 2 - 1);
  let res;
  switch (Math.floor(h7 / 60)) {
    case 0:
      res = {
        r: i10 * (1 + s9 * (3 / (2 - f7) - 1)),
        g: i10 * (1 + s9 * (3 * (1 - f7) / (2 - f7) - 1)),
        b: i10 * (1 - s9)
      };
      break;
    case 1:
      res = {
        r: i10 * (1 + s9 * (3 * (1 - f7) / (2 - f7) - 1)),
        g: i10 * (1 + s9 * (3 / (2 - f7) - 1)),
        b: i10 * (1 - s9)
      };
      break;
    case 2:
      res = {
        r: i10 * (1 - s9),
        g: i10 * (1 + s9 * (3 / (2 - f7) - 1)),
        b: i10 * (1 + s9 * (3 * (1 - f7) / (2 - f7) - 1))
      };
      break;
    case 3:
      res = {
        r: i10 * (1 - s9),
        g: i10 * (1 + s9 * (3 * (1 - f7) / (2 - f7) - 1)),
        b: i10 * (1 + s9 * (3 / (2 - f7) - 1))
      };
      break;
    case 4:
      res = {
        r: i10 * (1 + s9 * (3 * (1 - f7) / (2 - f7) - 1)),
        g: i10 * (1 - s9),
        b: i10 * (1 + s9 * (3 / (2 - f7) - 1))
      };
      break;
    case 5:
      res = {
        r: i10 * (1 + s9 * (3 / (2 - f7) - 1)),
        g: i10 * (1 - s9),
        b: i10 * (1 + s9 * (3 * (1 - f7) / (2 - f7) - 1))
      };
      break;
    default:
      res = { r: i10 * (1 - s9), g: i10 * (1 - s9), b: i10 * (1 - s9) };
  }
  res.mode = "rgb";
  if (alpha !== void 0) res.alpha = alpha;
  return res;
}
var init_convertHsiToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsi/convertHsiToRgb.js"() {
    init_normalizeHue();
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsi/convertRgbToHsi.js
function convertRgbToHsi({ r: r11, g: g3, b: b4, alpha }) {
  if (r11 === void 0) r11 = 0;
  if (g3 === void 0) g3 = 0;
  if (b4 === void 0) b4 = 0;
  let M4 = Math.max(r11, g3, b4), m4 = Math.min(r11, g3, b4);
  let res = {
    mode: "hsi",
    s: r11 + g3 + b4 === 0 ? 0 : 1 - 3 * m4 / (r11 + g3 + b4),
    i: (r11 + g3 + b4) / 3
  };
  if (M4 - m4 !== 0)
    res.h = (M4 === r11 ? (g3 - b4) / (M4 - m4) + (g3 < b4) * 6 : M4 === g3 ? (b4 - r11) / (M4 - m4) + 2 : (r11 - g3) / (M4 - m4) + 4) * 60;
  if (alpha !== void 0) res.alpha = alpha;
  return res;
}
var init_convertRgbToHsi = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsi/convertRgbToHsi.js"() {
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsi/definition.js
var definition6, definition_default6;
var init_definition6 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsi/definition.js"() {
    init_convertHsiToRgb();
    init_convertRgbToHsi();
    init_hue();
    init_alpha();
    init_linear();
    init_difference();
    init_average();
    definition6 = {
      mode: "hsi",
      toMode: {
        rgb: convertHsiToRgb
      },
      parse: ["--hsi"],
      serialize: "--hsi",
      fromMode: {
        rgb: convertRgbToHsi
      },
      channels: ["h", "s", "i", "alpha"],
      ranges: {
        h: [0, 360]
      },
      gamut: "rgb",
      interpolate: {
        h: { use: interpolatorLinear, fixup: fixupHueShorter },
        s: interpolatorLinear,
        i: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      },
      difference: {
        h: differenceHueSaturation
      },
      average: {
        h: averageAngle
      }
    };
    definition_default6 = definition6;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsl/convertHslToRgb.js
function convertHslToRgb({ h: h7, s: s9, l: l4, alpha }) {
  h7 = normalizeHue_default(h7 !== void 0 ? h7 : 0);
  if (s9 === void 0) s9 = 0;
  if (l4 === void 0) l4 = 0;
  let m1 = l4 + s9 * (l4 < 0.5 ? l4 : 1 - l4);
  let m22 = m1 - (m1 - l4) * 2 * Math.abs(h7 / 60 % 2 - 1);
  let res;
  switch (Math.floor(h7 / 60)) {
    case 0:
      res = { r: m1, g: m22, b: 2 * l4 - m1 };
      break;
    case 1:
      res = { r: m22, g: m1, b: 2 * l4 - m1 };
      break;
    case 2:
      res = { r: 2 * l4 - m1, g: m1, b: m22 };
      break;
    case 3:
      res = { r: 2 * l4 - m1, g: m22, b: m1 };
      break;
    case 4:
      res = { r: m22, g: 2 * l4 - m1, b: m1 };
      break;
    case 5:
      res = { r: m1, g: 2 * l4 - m1, b: m22 };
      break;
    default:
      res = { r: 2 * l4 - m1, g: 2 * l4 - m1, b: 2 * l4 - m1 };
  }
  res.mode = "rgb";
  if (alpha !== void 0) res.alpha = alpha;
  return res;
}
var init_convertHslToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsl/convertHslToRgb.js"() {
    init_normalizeHue();
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsl/convertRgbToHsl.js
function convertRgbToHsl({ r: r11, g: g3, b: b4, alpha }) {
  if (r11 === void 0) r11 = 0;
  if (g3 === void 0) g3 = 0;
  if (b4 === void 0) b4 = 0;
  let M4 = Math.max(r11, g3, b4), m4 = Math.min(r11, g3, b4);
  let res = {
    mode: "hsl",
    s: M4 === m4 ? 0 : (M4 - m4) / (1 - Math.abs(M4 + m4 - 1)),
    l: 0.5 * (M4 + m4)
  };
  if (M4 - m4 !== 0)
    res.h = (M4 === r11 ? (g3 - b4) / (M4 - m4) + (g3 < b4) * 6 : M4 === g3 ? (b4 - r11) / (M4 - m4) + 2 : (r11 - g3) / (M4 - m4) + 4) * 60;
  if (alpha !== void 0) res.alpha = alpha;
  return res;
}
var init_convertRgbToHsl = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsl/convertRgbToHsl.js"() {
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/util/hue.js
var hueToDeg, hue_default;
var init_hue2 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/util/hue.js"() {
    hueToDeg = (val, unit) => {
      switch (unit) {
        case "deg":
          return +val;
        case "rad":
          return val / Math.PI * 180;
        case "grad":
          return val / 10 * 9;
        case "turn":
          return val * 360;
      }
    };
    hue_default = hueToDeg;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsl/parseHslLegacy.js
var hsl_old, parseHslLegacy, parseHslLegacy_default;
var init_parseHslLegacy = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsl/parseHslLegacy.js"() {
    init_hue2();
    init_regex();
    hsl_old = new RegExp(
      `^hsla?\\(\\s*${hue}${c8}${per}${c8}${per}\\s*(?:,\\s*${num_per}\\s*)?\\)$`
    );
    parseHslLegacy = (color) => {
      let match = color.match(hsl_old);
      if (!match) return;
      let res = { mode: "hsl" };
      if (match[3] !== void 0) {
        res.h = +match[3];
      } else if (match[1] !== void 0 && match[2] !== void 0) {
        res.h = hue_default(match[1], match[2]);
      }
      if (match[4] !== void 0) {
        res.s = Math.min(Math.max(0, match[4] / 100), 1);
      }
      if (match[5] !== void 0) {
        res.l = Math.min(Math.max(0, match[5] / 100), 1);
      }
      if (match[6] !== void 0) {
        res.alpha = Math.max(0, Math.min(1, match[6] / 100));
      } else if (match[7] !== void 0) {
        res.alpha = Math.max(0, Math.min(1, +match[7]));
      }
      return res;
    };
    parseHslLegacy_default = parseHslLegacy;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsl/parseHsl.js
function parseHsl(color, parsed) {
  if (!parsed || parsed[0] !== "hsl" && parsed[0] !== "hsla") {
    return void 0;
  }
  const res = { mode: "hsl" };
  const [, h7, s9, l4, alpha] = parsed;
  if (h7.type !== Tok.None) {
    if (h7.type === Tok.Percentage) {
      return void 0;
    }
    res.h = h7.value;
  }
  if (s9.type !== Tok.None) {
    if (s9.type === Tok.Hue) {
      return void 0;
    }
    res.s = s9.value / 100;
  }
  if (l4.type !== Tok.None) {
    if (l4.type === Tok.Hue) {
      return void 0;
    }
    res.l = l4.value / 100;
  }
  if (alpha.type !== Tok.None) {
    res.alpha = Math.min(
      1,
      Math.max(
        0,
        alpha.type === Tok.Number ? alpha.value : alpha.value / 100
      )
    );
  }
  return res;
}
var parseHsl_default;
var init_parseHsl = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsl/parseHsl.js"() {
    init_parse2();
    parseHsl_default = parseHsl;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsl/definition.js
var definition7, definition_default7;
var init_definition7 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsl/definition.js"() {
    init_convertHslToRgb();
    init_convertRgbToHsl();
    init_parseHslLegacy();
    init_parseHsl();
    init_hue();
    init_alpha();
    init_linear();
    init_difference();
    init_average();
    definition7 = {
      mode: "hsl",
      toMode: {
        rgb: convertHslToRgb
      },
      fromMode: {
        rgb: convertRgbToHsl
      },
      channels: ["h", "s", "l", "alpha"],
      ranges: {
        h: [0, 360]
      },
      gamut: "rgb",
      parse: [parseHsl_default, parseHslLegacy_default],
      serialize: (c9) => `hsl(${c9.h !== void 0 ? c9.h : "none"} ${c9.s !== void 0 ? c9.s * 100 + "%" : "none"} ${c9.l !== void 0 ? c9.l * 100 + "%" : "none"}${c9.alpha < 1 ? ` / ${c9.alpha}` : ""})`,
      interpolate: {
        h: { use: interpolatorLinear, fixup: fixupHueShorter },
        s: interpolatorLinear,
        l: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      },
      difference: {
        h: differenceHueSaturation
      },
      average: {
        h: averageAngle
      }
    };
    definition_default7 = definition7;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsv/convertHsvToRgb.js
function convertHsvToRgb({ h: h7, s: s9, v: v4, alpha }) {
  h7 = normalizeHue_default(h7 !== void 0 ? h7 : 0);
  if (s9 === void 0) s9 = 0;
  if (v4 === void 0) v4 = 0;
  let f7 = Math.abs(h7 / 60 % 2 - 1);
  let res;
  switch (Math.floor(h7 / 60)) {
    case 0:
      res = { r: v4, g: v4 * (1 - s9 * f7), b: v4 * (1 - s9) };
      break;
    case 1:
      res = { r: v4 * (1 - s9 * f7), g: v4, b: v4 * (1 - s9) };
      break;
    case 2:
      res = { r: v4 * (1 - s9), g: v4, b: v4 * (1 - s9 * f7) };
      break;
    case 3:
      res = { r: v4 * (1 - s9), g: v4 * (1 - s9 * f7), b: v4 };
      break;
    case 4:
      res = { r: v4 * (1 - s9 * f7), g: v4 * (1 - s9), b: v4 };
      break;
    case 5:
      res = { r: v4, g: v4 * (1 - s9), b: v4 * (1 - s9 * f7) };
      break;
    default:
      res = { r: v4 * (1 - s9), g: v4 * (1 - s9), b: v4 * (1 - s9) };
  }
  res.mode = "rgb";
  if (alpha !== void 0) res.alpha = alpha;
  return res;
}
var init_convertHsvToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsv/convertHsvToRgb.js"() {
    init_normalizeHue();
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsv/convertRgbToHsv.js
function convertRgbToHsv({ r: r11, g: g3, b: b4, alpha }) {
  if (r11 === void 0) r11 = 0;
  if (g3 === void 0) g3 = 0;
  if (b4 === void 0) b4 = 0;
  let M4 = Math.max(r11, g3, b4), m4 = Math.min(r11, g3, b4);
  let res = {
    mode: "hsv",
    s: M4 === 0 ? 0 : 1 - m4 / M4,
    v: M4
  };
  if (M4 - m4 !== 0)
    res.h = (M4 === r11 ? (g3 - b4) / (M4 - m4) + (g3 < b4) * 6 : M4 === g3 ? (b4 - r11) / (M4 - m4) + 2 : (r11 - g3) / (M4 - m4) + 4) * 60;
  if (alpha !== void 0) res.alpha = alpha;
  return res;
}
var init_convertRgbToHsv = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsv/convertRgbToHsv.js"() {
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsv/definition.js
var definition8, definition_default8;
var init_definition8 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hsv/definition.js"() {
    init_convertHsvToRgb();
    init_convertRgbToHsv();
    init_hue();
    init_alpha();
    init_linear();
    init_difference();
    init_average();
    definition8 = {
      mode: "hsv",
      toMode: {
        rgb: convertHsvToRgb
      },
      parse: ["--hsv"],
      serialize: "--hsv",
      fromMode: {
        rgb: convertRgbToHsv
      },
      channels: ["h", "s", "v", "alpha"],
      ranges: {
        h: [0, 360]
      },
      gamut: "rgb",
      interpolate: {
        h: { use: interpolatorLinear, fixup: fixupHueShorter },
        s: interpolatorLinear,
        v: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      },
      difference: {
        h: differenceHueSaturation
      },
      average: {
        h: averageAngle
      }
    };
    definition_default8 = definition8;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hwb/convertHwbToRgb.js
function convertHwbToRgb({ h: h7, w: w3, b: b4, alpha }) {
  if (w3 === void 0) w3 = 0;
  if (b4 === void 0) b4 = 0;
  if (w3 + b4 > 1) {
    let s9 = w3 + b4;
    w3 /= s9;
    b4 /= s9;
  }
  return convertHsvToRgb({
    h: h7,
    s: b4 === 1 ? 1 : 1 - w3 / (1 - b4),
    v: 1 - b4,
    alpha
  });
}
var init_convertHwbToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hwb/convertHwbToRgb.js"() {
    init_convertHsvToRgb();
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hwb/convertRgbToHwb.js
function convertRgbToHwb(rgba) {
  let hsv2 = convertRgbToHsv(rgba);
  if (hsv2 === void 0) return void 0;
  let s9 = hsv2.s !== void 0 ? hsv2.s : 0;
  let v4 = hsv2.v !== void 0 ? hsv2.v : 0;
  let res = {
    mode: "hwb",
    w: (1 - s9) * v4,
    b: 1 - v4
  };
  if (hsv2.h !== void 0) res.h = hsv2.h;
  if (hsv2.alpha !== void 0) res.alpha = hsv2.alpha;
  return res;
}
var init_convertRgbToHwb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hwb/convertRgbToHwb.js"() {
    init_convertRgbToHsv();
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hwb/parseHwb.js
function ParseHwb(color, parsed) {
  if (!parsed || parsed[0] !== "hwb") {
    return void 0;
  }
  const res = { mode: "hwb" };
  const [, h7, w3, b4, alpha] = parsed;
  if (h7.type !== Tok.None) {
    if (h7.type === Tok.Percentage) {
      return void 0;
    }
    res.h = h7.value;
  }
  if (w3.type !== Tok.None) {
    if (w3.type === Tok.Hue) {
      return void 0;
    }
    res.w = w3.value / 100;
  }
  if (b4.type !== Tok.None) {
    if (b4.type === Tok.Hue) {
      return void 0;
    }
    res.b = b4.value / 100;
  }
  if (alpha.type !== Tok.None) {
    res.alpha = Math.min(
      1,
      Math.max(
        0,
        alpha.type === Tok.Number ? alpha.value : alpha.value / 100
      )
    );
  }
  return res;
}
var parseHwb_default;
var init_parseHwb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hwb/parseHwb.js"() {
    init_parse2();
    parseHwb_default = ParseHwb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hwb/definition.js
var definition9, definition_default9;
var init_definition9 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hwb/definition.js"() {
    init_convertHwbToRgb();
    init_convertRgbToHwb();
    init_parseHwb();
    init_hue();
    init_alpha();
    init_linear();
    init_difference();
    init_average();
    definition9 = {
      mode: "hwb",
      toMode: {
        rgb: convertHwbToRgb
      },
      fromMode: {
        rgb: convertRgbToHwb
      },
      channels: ["h", "w", "b", "alpha"],
      ranges: {
        h: [0, 360]
      },
      gamut: "rgb",
      parse: [parseHwb_default],
      serialize: (c9) => `hwb(${c9.h !== void 0 ? c9.h : "none"} ${c9.w !== void 0 ? c9.w * 100 + "%" : "none"} ${c9.b !== void 0 ? c9.b * 100 + "%" : "none"}${c9.alpha < 1 ? ` / ${c9.alpha}` : ""})`,
      interpolate: {
        h: { use: interpolatorLinear, fixup: fixupHueShorter },
        w: interpolatorLinear,
        b: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      },
      difference: {
        h: differenceHueNaive
      },
      average: {
        h: averageAngle
      }
    };
    definition_default9 = definition9;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hdr/constants.js
var YW;
var init_constants7 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hdr/constants.js"() {
    YW = 203;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hdr/transfer.js
function transferPqDecode(v4) {
  if (v4 < 0) return 0;
  const c9 = Math.pow(v4, 1 / M22);
  return 1e4 * Math.pow(Math.max(0, c9 - C1) / (C2 - C3 * c9), 1 / M1);
}
function transferPqEncode(v4) {
  if (v4 < 0) return 0;
  const c9 = Math.pow(v4 / 1e4, M1);
  return Math.pow((C1 + C2 * c9) / (1 + C3 * c9), M22);
}
var M1, M22, C1, C2, C3;
var init_transfer = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/hdr/transfer.js"() {
    M1 = 0.1593017578125;
    M22 = 78.84375;
    C1 = 0.8359375;
    C2 = 18.8515625;
    C3 = 18.6875;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/itp/convertItpToXyz65.js
var toRel, convertItpToXyz65, convertItpToXyz65_default;
var init_convertItpToXyz65 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/itp/convertItpToXyz65.js"() {
    init_constants7();
    init_transfer();
    toRel = (c9) => Math.max(c9 / YW, 0);
    convertItpToXyz65 = ({ i: i10, t: t8, p: p7, alpha }) => {
      if (i10 === void 0) i10 = 0;
      if (t8 === void 0) t8 = 0;
      if (p7 === void 0) p7 = 0;
      const l4 = transferPqDecode(
        i10 + 0.008609037037932761 * t8 + 0.11102962500302593 * p7
      );
      const m4 = transferPqDecode(
        i10 - 0.00860903703793275 * t8 - 0.11102962500302599 * p7
      );
      const s9 = transferPqDecode(
        i10 + 0.5600313357106791 * t8 - 0.32062717498731885 * p7
      );
      const res = {
        mode: "xyz65",
        x: toRel(
          2.070152218389422 * l4 - 1.3263473389671556 * m4 + 0.2066510476294051 * s9
        ),
        y: toRel(
          0.3647385209748074 * l4 + 0.680566024947227 * m4 - 0.0453045459220346 * s9
        ),
        z: toRel(
          -0.049747207535812 * l4 - 0.0492609666966138 * m4 + 1.1880659249923042 * s9
        )
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertItpToXyz65_default = convertItpToXyz65;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/itp/convertXyz65ToItp.js
var toAbs, convertXyz65ToItp, convertXyz65ToItp_default;
var init_convertXyz65ToItp = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/itp/convertXyz65ToItp.js"() {
    init_constants7();
    init_transfer();
    toAbs = (c9 = 0) => Math.max(c9 * YW, 0);
    convertXyz65ToItp = ({ x: x3, y: y4, z: z2, alpha }) => {
      const absX = toAbs(x3);
      const absY = toAbs(y4);
      const absZ = toAbs(z2);
      const l4 = transferPqEncode(
        0.3592832590121217 * absX + 0.6976051147779502 * absY - 0.0358915932320289 * absZ
      );
      const m4 = transferPqEncode(
        -0.1920808463704995 * absX + 1.1004767970374323 * absY + 0.0753748658519118 * absZ
      );
      const s9 = transferPqEncode(
        0.0070797844607477 * absX + 0.0748396662186366 * absY + 0.8433265453898765 * absZ
      );
      const i10 = 0.5 * l4 + 0.5 * m4;
      const t8 = 1.61376953125 * l4 - 3.323486328125 * m4 + 1.709716796875 * s9;
      const p7 = 4.378173828125 * l4 - 4.24560546875 * m4 - 0.132568359375 * s9;
      const res = { mode: "itp", i: i10, t: t8, p: p7 };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertXyz65ToItp_default = convertXyz65ToItp;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/itp/definition.js
var definition10, definition_default10;
var init_definition10 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/itp/definition.js"() {
    init_linear();
    init_alpha();
    init_convertItpToXyz65();
    init_convertXyz65ToItp();
    init_convertRgbToXyz65();
    init_convertXyz65ToRgb();
    definition10 = {
      mode: "itp",
      channels: ["i", "t", "p", "alpha"],
      parse: ["--ictcp"],
      serialize: "--ictcp",
      toMode: {
        xyz65: convertItpToXyz65_default,
        rgb: (color) => convertXyz65ToRgb_default(convertItpToXyz65_default(color))
      },
      fromMode: {
        xyz65: convertXyz65ToItp_default,
        rgb: (color) => convertXyz65ToItp_default(convertRgbToXyz65_default(color))
      },
      ranges: {
        i: [0, 0.581],
        t: [-0.369, 0.272],
        p: [-0.164, 0.331]
      },
      interpolate: {
        i: interpolatorLinear,
        t: interpolatorLinear,
        p: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      }
    };
    definition_default10 = definition10;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jab/convertXyz65ToJab.js
var p5, d0, jabPqEncode, abs, convertXyz65ToJab, convertXyz65ToJab_default;
var init_convertXyz65ToJab = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jab/convertXyz65ToJab.js"() {
    init_transfer();
    p5 = 134.03437499999998;
    d0 = 16295499532821565e-27;
    jabPqEncode = (v4) => {
      if (v4 < 0) return 0;
      let vn3 = Math.pow(v4 / 1e4, M1);
      return Math.pow((C1 + C2 * vn3) / (1 + C3 * vn3), p5);
    };
    abs = (v4 = 0) => Math.max(v4 * 203, 0);
    convertXyz65ToJab = ({ x: x3, y: y4, z: z2, alpha }) => {
      x3 = abs(x3);
      y4 = abs(y4);
      z2 = abs(z2);
      let xp = 1.15 * x3 - 0.15 * z2;
      let yp = 0.66 * y4 + 0.34 * x3;
      let l4 = jabPqEncode(0.41478972 * xp + 0.579999 * yp + 0.014648 * z2);
      let m4 = jabPqEncode(-0.20151 * xp + 1.120649 * yp + 0.0531008 * z2);
      let s9 = jabPqEncode(-0.0166008 * xp + 0.2648 * yp + 0.6684799 * z2);
      let i10 = (l4 + m4) / 2;
      let res = {
        mode: "jab",
        j: 0.44 * i10 / (1 - 0.56 * i10) - d0,
        a: 3.524 * l4 - 4.066708 * m4 + 0.542708 * s9,
        b: 0.199076 * l4 + 1.096799 * m4 - 1.295875 * s9
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertXyz65ToJab_default = convertXyz65ToJab;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jab/convertJabToXyz65.js
var p6, d02, jabPqDecode, rel, convertJabToXyz65, convertJabToXyz65_default;
var init_convertJabToXyz65 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jab/convertJabToXyz65.js"() {
    init_transfer();
    p6 = 134.03437499999998;
    d02 = 16295499532821565e-27;
    jabPqDecode = (v4) => {
      if (v4 < 0) return 0;
      let vp = Math.pow(v4, 1 / p6);
      return 1e4 * Math.pow((C1 - vp) / (C3 * vp - C2), 1 / M1);
    };
    rel = (v4) => v4 / 203;
    convertJabToXyz65 = ({ j: j3, a: a4, b: b4, alpha }) => {
      if (j3 === void 0) j3 = 0;
      if (a4 === void 0) a4 = 0;
      if (b4 === void 0) b4 = 0;
      let i10 = (j3 + d02) / (0.44 + 0.56 * (j3 + d02));
      let l4 = jabPqDecode(i10 + 0.13860504 * a4 + 0.058047316 * b4);
      let m4 = jabPqDecode(i10 - 0.13860504 * a4 - 0.058047316 * b4);
      let s9 = jabPqDecode(i10 - 0.096019242 * a4 - 0.8118919 * b4);
      let res = {
        mode: "xyz65",
        x: rel(
          1.661373024652174 * l4 - 0.914523081304348 * m4 + 0.23136208173913045 * s9
        ),
        y: rel(
          -0.3250758611844533 * l4 + 1.571847026732543 * m4 - 0.21825383453227928 * s9
        ),
        z: rel(-0.090982811 * l4 - 0.31272829 * m4 + 1.5227666 * s9)
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertJabToXyz65_default = convertJabToXyz65;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jab/convertRgbToJab.js
var convertRgbToJab, convertRgbToJab_default;
var init_convertRgbToJab = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jab/convertRgbToJab.js"() {
    init_convertXyz65ToJab();
    init_convertRgbToXyz65();
    convertRgbToJab = (rgb3) => {
      let res = convertXyz65ToJab_default(convertRgbToXyz65_default(rgb3));
      if (rgb3.r === rgb3.b && rgb3.b === rgb3.g) {
        res.a = res.b = 0;
      }
      return res;
    };
    convertRgbToJab_default = convertRgbToJab;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jab/convertJabToRgb.js
var convertJabToRgb, convertJabToRgb_default;
var init_convertJabToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jab/convertJabToRgb.js"() {
    init_convertXyz65ToRgb();
    init_convertJabToXyz65();
    convertJabToRgb = (color) => convertXyz65ToRgb_default(convertJabToXyz65_default(color));
    convertJabToRgb_default = convertJabToRgb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jab/definition.js
var definition11, definition_default11;
var init_definition11 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jab/definition.js"() {
    init_convertXyz65ToJab();
    init_convertJabToXyz65();
    init_convertRgbToJab();
    init_convertJabToRgb();
    init_linear();
    init_alpha();
    definition11 = {
      mode: "jab",
      channels: ["j", "a", "b", "alpha"],
      parse: ["--jzazbz"],
      serialize: "--jzazbz",
      fromMode: {
        rgb: convertRgbToJab_default,
        xyz65: convertXyz65ToJab_default
      },
      toMode: {
        rgb: convertJabToRgb_default,
        xyz65: convertJabToXyz65_default
      },
      ranges: {
        j: [0, 0.222],
        a: [-0.109, 0.129],
        b: [-0.185, 0.134]
      },
      interpolate: {
        j: interpolatorLinear,
        a: interpolatorLinear,
        b: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      }
    };
    definition_default11 = definition11;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jch/convertJabToJch.js
var convertJabToJch, convertJabToJch_default;
var init_convertJabToJch = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jch/convertJabToJch.js"() {
    init_normalizeHue();
    convertJabToJch = ({ j: j3, a: a4, b: b4, alpha }) => {
      if (a4 === void 0) a4 = 0;
      if (b4 === void 0) b4 = 0;
      let c9 = Math.sqrt(a4 * a4 + b4 * b4);
      let res = {
        mode: "jch",
        j: j3,
        c: c9
      };
      if (c9) {
        res.h = normalizeHue_default(Math.atan2(b4, a4) * 180 / Math.PI);
      }
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertJabToJch_default = convertJabToJch;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jch/convertJchToJab.js
var convertJchToJab, convertJchToJab_default;
var init_convertJchToJab = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jch/convertJchToJab.js"() {
    convertJchToJab = ({ j: j3, c: c9, h: h7, alpha }) => {
      if (h7 === void 0) h7 = 0;
      let res = {
        mode: "jab",
        j: j3,
        a: c9 ? c9 * Math.cos(h7 / 180 * Math.PI) : 0,
        b: c9 ? c9 * Math.sin(h7 / 180 * Math.PI) : 0
      };
      if (alpha !== void 0) res.alpha = alpha;
      return res;
    };
    convertJchToJab_default = convertJchToJab;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jch/definition.js
var definition12, definition_default12;
var init_definition12 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/jch/definition.js"() {
    init_convertJabToJch();
    init_convertJchToJab();
    init_convertJabToRgb();
    init_convertRgbToJab();
    init_hue();
    init_alpha();
    init_linear();
    init_difference();
    init_average();
    definition12 = {
      mode: "jch",
      parse: ["--jzczhz"],
      serialize: "--jzczhz",
      toMode: {
        jab: convertJchToJab_default,
        rgb: (c9) => convertJabToRgb_default(convertJchToJab_default(c9))
      },
      fromMode: {
        rgb: (c9) => convertJabToJch_default(convertRgbToJab_default(c9)),
        jab: convertJabToJch_default
      },
      channels: ["j", "c", "h", "alpha"],
      ranges: {
        j: [0, 0.221],
        c: [0, 0.19],
        h: [0, 360]
      },
      interpolate: {
        h: { use: interpolatorLinear, fixup: fixupHueShorter },
        c: interpolatorLinear,
        j: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      },
      difference: {
        h: differenceHueChroma
      },
      average: {
        h: averageAngle
      }
    };
    definition_default12 = definition12;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz50/constants.js
var k4, e12;
var init_constants8 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz50/constants.js"() {
    k4 = Math.pow(29, 3) / Math.pow(3, 3);
    e12 = Math.pow(6, 3) / Math.pow(29, 3);
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab/convertLabToXyz50.js
var fn4, convertLabToXyz50, convertLabToXyz50_default;
var init_convertLabToXyz50 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab/convertLabToXyz50.js"() {
    init_constants8();
    init_constants5();
    fn4 = (v4) => Math.pow(v4, 3) > e12 ? Math.pow(v4, 3) : (116 * v4 - 16) / k4;
    convertLabToXyz50 = ({ l: l4, a: a4, b: b4, alpha }) => {
      if (l4 === void 0) l4 = 0;
      if (a4 === void 0) a4 = 0;
      if (b4 === void 0) b4 = 0;
      let fy = (l4 + 16) / 116;
      let fx = a4 / 500 + fy;
      let fz = fy - b4 / 200;
      let res = {
        mode: "xyz50",
        x: fn4(fx) * D50.X,
        y: fn4(fy) * D50.Y,
        z: fn4(fz) * D50.Z
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertLabToXyz50_default = convertLabToXyz50;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz50/convertXyz50ToRgb.js
var convertXyz50ToRgb, convertXyz50ToRgb_default;
var init_convertXyz50ToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz50/convertXyz50ToRgb.js"() {
    init_convertLrgbToRgb();
    convertXyz50ToRgb = ({ x: x3, y: y4, z: z2, alpha }) => {
      if (x3 === void 0) x3 = 0;
      if (y4 === void 0) y4 = 0;
      if (z2 === void 0) z2 = 0;
      let res = convertLrgbToRgb_default({
        r: x3 * 3.1341359569958707 - y4 * 1.6173863321612538 - 0.4906619460083532 * z2,
        g: x3 * -0.978795502912089 + y4 * 1.916254567259524 + 0.03344273116131949 * z2,
        b: x3 * 0.07195537988411677 - y4 * 0.2289768264158322 + 1.405386058324125 * z2
      });
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertXyz50ToRgb_default = convertXyz50ToRgb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab/convertLabToRgb.js
var convertLabToRgb, convertLabToRgb_default;
var init_convertLabToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab/convertLabToRgb.js"() {
    init_convertLabToXyz50();
    init_convertXyz50ToRgb();
    convertLabToRgb = (lab2) => convertXyz50ToRgb_default(convertLabToXyz50_default(lab2));
    convertLabToRgb_default = convertLabToRgb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz50/convertRgbToXyz50.js
var convertRgbToXyz50, convertRgbToXyz50_default;
var init_convertRgbToXyz50 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz50/convertRgbToXyz50.js"() {
    init_convertRgbToLrgb();
    convertRgbToXyz50 = (rgb3) => {
      let { r: r11, g: g3, b: b4, alpha } = convertRgbToLrgb_default(rgb3);
      let res = {
        mode: "xyz50",
        x: 0.436065742824811 * r11 + 0.3851514688337912 * g3 + 0.14307845442264197 * b4,
        y: 0.22249319175623702 * r11 + 0.7168870538238823 * g3 + 0.06061979053616537 * b4,
        z: 0.013923904500943465 * r11 + 0.09708128566574634 * g3 + 0.7140993584005155 * b4
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertRgbToXyz50_default = convertRgbToXyz50;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab/convertXyz50ToLab.js
var f6, convertXyz50ToLab, convertXyz50ToLab_default;
var init_convertXyz50ToLab = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab/convertXyz50ToLab.js"() {
    init_constants8();
    init_constants5();
    f6 = (value) => value > e12 ? Math.cbrt(value) : (k4 * value + 16) / 116;
    convertXyz50ToLab = ({ x: x3, y: y4, z: z2, alpha }) => {
      if (x3 === void 0) x3 = 0;
      if (y4 === void 0) y4 = 0;
      if (z2 === void 0) z2 = 0;
      let f0 = f6(x3 / D50.X);
      let f1 = f6(y4 / D50.Y);
      let f22 = f6(z2 / D50.Z);
      let res = {
        mode: "lab",
        l: 116 * f1 - 16,
        a: 500 * (f0 - f1),
        b: 200 * (f1 - f22)
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertXyz50ToLab_default = convertXyz50ToLab;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab/convertRgbToLab.js
var convertRgbToLab, convertRgbToLab_default;
var init_convertRgbToLab = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab/convertRgbToLab.js"() {
    init_convertRgbToXyz50();
    init_convertXyz50ToLab();
    convertRgbToLab = (rgb3) => {
      let res = convertXyz50ToLab_default(convertRgbToXyz50_default(rgb3));
      if (rgb3.r === rgb3.b && rgb3.b === rgb3.g) {
        res.a = res.b = 0;
      }
      return res;
    };
    convertRgbToLab_default = convertRgbToLab;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab/parseLab.js
function parseLab(color, parsed) {
  if (!parsed || parsed[0] !== "lab") {
    return void 0;
  }
  const res = { mode: "lab" };
  const [, l4, a4, b4, alpha] = parsed;
  if (l4.type === Tok.Hue || a4.type === Tok.Hue || b4.type === Tok.Hue) {
    return void 0;
  }
  if (l4.type !== Tok.None) {
    res.l = Math.min(Math.max(0, l4.value), 100);
  }
  if (a4.type !== Tok.None) {
    res.a = a4.type === Tok.Number ? a4.value : a4.value * 125 / 100;
  }
  if (b4.type !== Tok.None) {
    res.b = b4.type === Tok.Number ? b4.value : b4.value * 125 / 100;
  }
  if (alpha.type !== Tok.None) {
    res.alpha = Math.min(
      1,
      Math.max(
        0,
        alpha.type === Tok.Number ? alpha.value : alpha.value / 100
      )
    );
  }
  return res;
}
var parseLab_default;
var init_parseLab = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab/parseLab.js"() {
    init_parse2();
    parseLab_default = parseLab;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab/definition.js
var definition13, definition_default13;
var init_definition13 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab/definition.js"() {
    init_convertLabToRgb();
    init_convertLabToXyz50();
    init_convertRgbToLab();
    init_convertXyz50ToLab();
    init_parseLab();
    init_linear();
    init_alpha();
    definition13 = {
      mode: "lab",
      toMode: {
        xyz50: convertLabToXyz50_default,
        rgb: convertLabToRgb_default
      },
      fromMode: {
        xyz50: convertXyz50ToLab_default,
        rgb: convertRgbToLab_default
      },
      channels: ["l", "a", "b", "alpha"],
      ranges: {
        l: [0, 100],
        a: [-125, 125],
        b: [-125, 125]
      },
      parse: [parseLab_default],
      serialize: (c9) => `lab(${c9.l !== void 0 ? c9.l : "none"} ${c9.a !== void 0 ? c9.a : "none"} ${c9.b !== void 0 ? c9.b : "none"}${c9.alpha < 1 ? ` / ${c9.alpha}` : ""})`,
      interpolate: {
        l: interpolatorLinear,
        a: interpolatorLinear,
        b: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      }
    };
    definition_default13 = definition13;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab65/definition.js
var definition14, definition_default14;
var init_definition14 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lab65/definition.js"() {
    init_convertLab65ToRgb();
    init_convertLab65ToXyz65();
    init_convertRgbToLab65();
    init_convertXyz65ToLab65();
    init_definition13();
    definition14 = {
      ...definition_default13,
      mode: "lab65",
      parse: ["--lab-d65"],
      serialize: "--lab-d65",
      toMode: {
        xyz65: convertLab65ToXyz65_default,
        rgb: convertLab65ToRgb_default
      },
      fromMode: {
        xyz65: convertXyz65ToLab65_default,
        rgb: convertRgbToLab65_default
      },
      ranges: {
        l: [0, 100],
        a: [-125, 125],
        b: [-125, 125]
      }
    };
    definition_default14 = definition14;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lch/parseLch.js
function parseLch(color, parsed) {
  if (!parsed || parsed[0] !== "lch") {
    return void 0;
  }
  const res = { mode: "lch" };
  const [, l4, c9, h7, alpha] = parsed;
  if (l4.type !== Tok.None) {
    if (l4.type === Tok.Hue) {
      return void 0;
    }
    res.l = Math.min(Math.max(0, l4.value), 100);
  }
  if (c9.type !== Tok.None) {
    res.c = Math.max(
      0,
      c9.type === Tok.Number ? c9.value : c9.value * 150 / 100
    );
  }
  if (h7.type !== Tok.None) {
    if (h7.type === Tok.Percentage) {
      return void 0;
    }
    res.h = h7.value;
  }
  if (alpha.type !== Tok.None) {
    res.alpha = Math.min(
      1,
      Math.max(
        0,
        alpha.type === Tok.Number ? alpha.value : alpha.value / 100
      )
    );
  }
  return res;
}
var parseLch_default;
var init_parseLch = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lch/parseLch.js"() {
    init_parse2();
    parseLch_default = parseLch;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lch/definition.js
var definition15, definition_default15;
var init_definition15 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lch/definition.js"() {
    init_convertLabToLch();
    init_convertLchToLab();
    init_convertLabToRgb();
    init_convertRgbToLab();
    init_parseLch();
    init_hue();
    init_alpha();
    init_linear();
    init_difference();
    init_average();
    definition15 = {
      mode: "lch",
      toMode: {
        lab: convertLchToLab_default,
        rgb: (c9) => convertLabToRgb_default(convertLchToLab_default(c9))
      },
      fromMode: {
        rgb: (c9) => convertLabToLch_default(convertRgbToLab_default(c9)),
        lab: convertLabToLch_default
      },
      channels: ["l", "c", "h", "alpha"],
      ranges: {
        l: [0, 100],
        c: [0, 150],
        h: [0, 360]
      },
      parse: [parseLch_default],
      serialize: (c9) => `lch(${c9.l !== void 0 ? c9.l : "none"} ${c9.c !== void 0 ? c9.c : "none"} ${c9.h !== void 0 ? c9.h : "none"}${c9.alpha < 1 ? ` / ${c9.alpha}` : ""})`,
      interpolate: {
        h: { use: interpolatorLinear, fixup: fixupHueShorter },
        c: interpolatorLinear,
        l: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      },
      difference: {
        h: differenceHueChroma
      },
      average: {
        h: averageAngle
      }
    };
    definition_default15 = definition15;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lch65/definition.js
var definition16, definition_default16;
var init_definition16 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lch65/definition.js"() {
    init_convertLabToLch();
    init_convertLchToLab();
    init_convertLab65ToRgb();
    init_convertRgbToLab65();
    init_definition15();
    definition16 = {
      ...definition_default15,
      mode: "lch65",
      parse: ["--lch-d65"],
      serialize: "--lch-d65",
      toMode: {
        lab65: (c9) => convertLchToLab_default(c9, "lab65"),
        rgb: (c9) => convertLab65ToRgb_default(convertLchToLab_default(c9, "lab65"))
      },
      fromMode: {
        rgb: (c9) => convertLabToLch_default(convertRgbToLab65_default(c9), "lch65"),
        lab65: (c9) => convertLabToLch_default(c9, "lch65")
      },
      ranges: {
        l: [0, 100],
        c: [0, 150],
        h: [0, 360]
      }
    };
    definition_default16 = definition16;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lchuv/convertLuvToLchuv.js
var convertLuvToLchuv, convertLuvToLchuv_default;
var init_convertLuvToLchuv = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lchuv/convertLuvToLchuv.js"() {
    init_normalizeHue();
    convertLuvToLchuv = ({ l: l4, u: u6, v: v4, alpha }) => {
      if (u6 === void 0) u6 = 0;
      if (v4 === void 0) v4 = 0;
      let c9 = Math.sqrt(u6 * u6 + v4 * v4);
      let res = {
        mode: "lchuv",
        l: l4,
        c: c9
      };
      if (c9) {
        res.h = normalizeHue_default(Math.atan2(v4, u6) * 180 / Math.PI);
      }
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertLuvToLchuv_default = convertLuvToLchuv;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lchuv/convertLchuvToLuv.js
var convertLchuvToLuv, convertLchuvToLuv_default;
var init_convertLchuvToLuv = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lchuv/convertLchuvToLuv.js"() {
    convertLchuvToLuv = ({ l: l4, c: c9, h: h7, alpha }) => {
      if (h7 === void 0) h7 = 0;
      let res = {
        mode: "luv",
        l: l4,
        u: c9 ? c9 * Math.cos(h7 / 180 * Math.PI) : 0,
        v: c9 ? c9 * Math.sin(h7 / 180 * Math.PI) : 0
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertLchuvToLuv_default = convertLchuvToLuv;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/luv/convertXyz50ToLuv.js
var u_fn, v_fn, un, vn, l_fn, convertXyz50ToLuv, convertXyz50ToLuv_default;
var init_convertXyz50ToLuv = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/luv/convertXyz50ToLuv.js"() {
    init_constants8();
    init_constants5();
    u_fn = (x3, y4, z2) => 4 * x3 / (x3 + 15 * y4 + 3 * z2);
    v_fn = (x3, y4, z2) => 9 * y4 / (x3 + 15 * y4 + 3 * z2);
    un = u_fn(D50.X, D50.Y, D50.Z);
    vn = v_fn(D50.X, D50.Y, D50.Z);
    l_fn = (value) => value <= e12 ? k4 * value : 116 * Math.cbrt(value) - 16;
    convertXyz50ToLuv = ({ x: x3, y: y4, z: z2, alpha }) => {
      if (x3 === void 0) x3 = 0;
      if (y4 === void 0) y4 = 0;
      if (z2 === void 0) z2 = 0;
      let l4 = l_fn(y4 / D50.Y);
      let u6 = u_fn(x3, y4, z2);
      let v4 = v_fn(x3, y4, z2);
      if (!isFinite(u6) || !isFinite(v4)) {
        l4 = u6 = v4 = 0;
      } else {
        u6 = 13 * l4 * (u6 - un);
        v4 = 13 * l4 * (v4 - vn);
      }
      let res = {
        mode: "luv",
        l: l4,
        u: u6,
        v: v4
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertXyz50ToLuv_default = convertXyz50ToLuv;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/luv/convertLuvToXyz50.js
var u_fn2, v_fn2, un2, vn2, convertLuvToXyz50, convertLuvToXyz50_default;
var init_convertLuvToXyz50 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/luv/convertLuvToXyz50.js"() {
    init_constants8();
    init_constants5();
    u_fn2 = (x3, y4, z2) => 4 * x3 / (x3 + 15 * y4 + 3 * z2);
    v_fn2 = (x3, y4, z2) => 9 * y4 / (x3 + 15 * y4 + 3 * z2);
    un2 = u_fn2(D50.X, D50.Y, D50.Z);
    vn2 = v_fn2(D50.X, D50.Y, D50.Z);
    convertLuvToXyz50 = ({ l: l4, u: u6, v: v4, alpha }) => {
      if (l4 === void 0) l4 = 0;
      if (l4 === 0) {
        return { mode: "xyz50", x: 0, y: 0, z: 0 };
      }
      if (u6 === void 0) u6 = 0;
      if (v4 === void 0) v4 = 0;
      let up = u6 / (13 * l4) + un2;
      let vp = v4 / (13 * l4) + vn2;
      let y4 = D50.Y * (l4 <= 8 ? l4 / k4 : Math.pow((l4 + 16) / 116, 3));
      let x3 = y4 * (9 * up) / (4 * vp);
      let z2 = y4 * (12 - 3 * up - 20 * vp) / (4 * vp);
      let res = { mode: "xyz50", x: x3, y: y4, z: z2 };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertLuvToXyz50_default = convertLuvToXyz50;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lchuv/definition.js
var convertRgbToLchuv, convertLchuvToRgb, definition17, definition_default17;
var init_definition17 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lchuv/definition.js"() {
    init_convertLuvToLchuv();
    init_convertLchuvToLuv();
    init_convertXyz50ToLuv();
    init_convertLuvToXyz50();
    init_convertXyz50ToRgb();
    init_convertRgbToXyz50();
    init_hue();
    init_alpha();
    init_linear();
    init_difference();
    init_average();
    convertRgbToLchuv = (rgb3) => convertLuvToLchuv_default(convertXyz50ToLuv_default(convertRgbToXyz50_default(rgb3)));
    convertLchuvToRgb = (lchuv2) => convertXyz50ToRgb_default(convertLuvToXyz50_default(convertLchuvToLuv_default(lchuv2)));
    definition17 = {
      mode: "lchuv",
      toMode: {
        luv: convertLchuvToLuv_default,
        rgb: convertLchuvToRgb
      },
      fromMode: {
        rgb: convertRgbToLchuv,
        luv: convertLuvToLchuv_default
      },
      channels: ["l", "c", "h", "alpha"],
      parse: ["--lchuv"],
      serialize: "--lchuv",
      ranges: {
        l: [0, 100],
        c: [0, 176.956],
        h: [0, 360]
      },
      interpolate: {
        h: { use: interpolatorLinear, fixup: fixupHueShorter },
        c: interpolatorLinear,
        l: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      },
      difference: {
        h: differenceHueChroma
      },
      average: {
        h: averageAngle
      }
    };
    definition_default17 = definition17;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lrgb/definition.js
var definition18, definition_default18;
var init_definition18 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/lrgb/definition.js"() {
    init_definition();
    init_convertRgbToLrgb();
    init_convertLrgbToRgb();
    definition18 = {
      ...definition_default,
      mode: "lrgb",
      toMode: {
        rgb: convertLrgbToRgb_default
      },
      fromMode: {
        rgb: convertRgbToLrgb_default
      },
      parse: ["srgb-linear"],
      serialize: "srgb-linear"
    };
    definition_default18 = definition18;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/luv/definition.js
var definition19, definition_default19;
var init_definition19 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/luv/definition.js"() {
    init_convertXyz50ToLuv();
    init_convertLuvToXyz50();
    init_convertXyz50ToRgb();
    init_convertRgbToXyz50();
    init_linear();
    init_alpha();
    definition19 = {
      mode: "luv",
      toMode: {
        xyz50: convertLuvToXyz50_default,
        rgb: (luv2) => convertXyz50ToRgb_default(convertLuvToXyz50_default(luv2))
      },
      fromMode: {
        xyz50: convertXyz50ToLuv_default,
        rgb: (rgb3) => convertXyz50ToLuv_default(convertRgbToXyz50_default(rgb3))
      },
      channels: ["l", "u", "v", "alpha"],
      parse: ["--luv"],
      serialize: "--luv",
      ranges: {
        l: [0, 100],
        u: [-84.936, 175.042],
        v: [-125.882, 87.243]
      },
      interpolate: {
        l: interpolatorLinear,
        u: interpolatorLinear,
        v: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      }
    };
    definition_default19 = definition19;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklab/convertLrgbToOklab.js
var convertLrgbToOklab, convertLrgbToOklab_default;
var init_convertLrgbToOklab = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklab/convertLrgbToOklab.js"() {
    convertLrgbToOklab = ({ r: r11, g: g3, b: b4, alpha }) => {
      if (r11 === void 0) r11 = 0;
      if (g3 === void 0) g3 = 0;
      if (b4 === void 0) b4 = 0;
      let L2 = Math.cbrt(
        0.412221469470763 * r11 + 0.5363325372617348 * g3 + 0.0514459932675022 * b4
      );
      let M4 = Math.cbrt(
        0.2119034958178252 * r11 + 0.6806995506452344 * g3 + 0.1073969535369406 * b4
      );
      let S3 = Math.cbrt(
        0.0883024591900564 * r11 + 0.2817188391361215 * g3 + 0.6299787016738222 * b4
      );
      let res = {
        mode: "oklab",
        l: 0.210454268309314 * L2 + 0.7936177747023054 * M4 - 0.0040720430116193 * S3,
        a: 1.9779985324311684 * L2 - 2.42859224204858 * M4 + 0.450593709617411 * S3,
        b: 0.0259040424655478 * L2 + 0.7827717124575296 * M4 - 0.8086757549230774 * S3
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertLrgbToOklab_default = convertLrgbToOklab;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklab/convertRgbToOklab.js
var convertRgbToOklab, convertRgbToOklab_default;
var init_convertRgbToOklab = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklab/convertRgbToOklab.js"() {
    init_convertRgbToLrgb();
    init_convertLrgbToOklab();
    convertRgbToOklab = (rgb3) => {
      let res = convertLrgbToOklab_default(convertRgbToLrgb_default(rgb3));
      if (rgb3.r === rgb3.b && rgb3.b === rgb3.g) {
        res.a = res.b = 0;
      }
      return res;
    };
    convertRgbToOklab_default = convertRgbToOklab;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklab/convertOklabToLrgb.js
var convertOklabToLrgb, convertOklabToLrgb_default;
var init_convertOklabToLrgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklab/convertOklabToLrgb.js"() {
    convertOklabToLrgb = ({ l: l4, a: a4, b: b4, alpha }) => {
      if (l4 === void 0) l4 = 0;
      if (a4 === void 0) a4 = 0;
      if (b4 === void 0) b4 = 0;
      let L2 = Math.pow(l4 + 0.3963377773761749 * a4 + 0.2158037573099136 * b4, 3);
      let M4 = Math.pow(l4 - 0.1055613458156586 * a4 - 0.0638541728258133 * b4, 3);
      let S3 = Math.pow(l4 - 0.0894841775298119 * a4 - 1.2914855480194092 * b4, 3);
      let res = {
        mode: "lrgb",
        r: 4.076741636075957 * L2 - 3.3077115392580616 * M4 + 0.2309699031821044 * S3,
        g: -1.2684379732850317 * L2 + 2.6097573492876887 * M4 - 0.3413193760026573 * S3,
        b: -0.0041960761386756 * L2 - 0.7034186179359362 * M4 + 1.7076146940746117 * S3
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertOklabToLrgb_default = convertOklabToLrgb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklab/convertOklabToRgb.js
var convertOklabToRgb, convertOklabToRgb_default;
var init_convertOklabToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklab/convertOklabToRgb.js"() {
    init_convertLrgbToRgb();
    init_convertOklabToLrgb();
    convertOklabToRgb = (c9) => convertLrgbToRgb_default(convertOklabToLrgb_default(c9));
    convertOklabToRgb_default = convertOklabToRgb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsl/helpers.js
function toe(x3) {
  const k_1 = 0.206;
  const k_2 = 0.03;
  const k_3 = (1 + k_1) / (1 + k_2);
  return 0.5 * (k_3 * x3 - k_1 + Math.sqrt((k_3 * x3 - k_1) * (k_3 * x3 - k_1) + 4 * k_2 * k_3 * x3));
}
function toe_inv(x3) {
  const k_1 = 0.206;
  const k_2 = 0.03;
  const k_3 = (1 + k_1) / (1 + k_2);
  return (x3 * x3 + k_1 * x3) / (k_3 * (x3 + k_2));
}
function compute_max_saturation(a4, b4) {
  let k0, k1, k22, k32, k42, wl, wm, ws;
  if (-1.88170328 * a4 - 0.80936493 * b4 > 1) {
    k0 = 1.19086277;
    k1 = 1.76576728;
    k22 = 0.59662641;
    k32 = 0.75515197;
    k42 = 0.56771245;
    wl = 4.0767416621;
    wm = -3.3077115913;
    ws = 0.2309699292;
  } else if (1.81444104 * a4 - 1.19445276 * b4 > 1) {
    k0 = 0.73956515;
    k1 = -0.45954404;
    k22 = 0.08285427;
    k32 = 0.1254107;
    k42 = 0.14503204;
    wl = -1.2684380046;
    wm = 2.6097574011;
    ws = -0.3413193965;
  } else {
    k0 = 1.35733652;
    k1 = -915799e-8;
    k22 = -1.1513021;
    k32 = -0.50559606;
    k42 = 692167e-8;
    wl = -0.0041960863;
    wm = -0.7034186147;
    ws = 1.707614701;
  }
  let S3 = k0 + k1 * a4 + k22 * b4 + k32 * a4 * a4 + k42 * a4 * b4;
  let k_l = 0.3963377774 * a4 + 0.2158037573 * b4;
  let k_m = -0.1055613458 * a4 - 0.0638541728 * b4;
  let k_s = -0.0894841775 * a4 - 1.291485548 * b4;
  {
    let l_ = 1 + S3 * k_l;
    let m_ = 1 + S3 * k_m;
    let s_ = 1 + S3 * k_s;
    let l4 = l_ * l_ * l_;
    let m4 = m_ * m_ * m_;
    let s9 = s_ * s_ * s_;
    let l_dS = 3 * k_l * l_ * l_;
    let m_dS = 3 * k_m * m_ * m_;
    let s_dS = 3 * k_s * s_ * s_;
    let l_dS2 = 6 * k_l * k_l * l_;
    let m_dS2 = 6 * k_m * k_m * m_;
    let s_dS2 = 6 * k_s * k_s * s_;
    let f7 = wl * l4 + wm * m4 + ws * s9;
    let f1 = wl * l_dS + wm * m_dS + ws * s_dS;
    let f22 = wl * l_dS2 + wm * m_dS2 + ws * s_dS2;
    S3 = S3 - f7 * f1 / (f1 * f1 - 0.5 * f7 * f22);
  }
  return S3;
}
function find_cusp(a4, b4) {
  let S_cusp = compute_max_saturation(a4, b4);
  let rgb3 = convertOklabToLrgb_default({ l: 1, a: S_cusp * a4, b: S_cusp * b4 });
  let L_cusp = Math.cbrt(1 / Math.max(rgb3.r, rgb3.g, rgb3.b));
  let C_cusp = L_cusp * S_cusp;
  return [L_cusp, C_cusp];
}
function find_gamut_intersection(a4, b4, L1, C12, L0, cusp = null) {
  if (!cusp) {
    cusp = find_cusp(a4, b4);
  }
  let t8;
  if ((L1 - L0) * cusp[1] - (cusp[0] - L0) * C12 <= 0) {
    t8 = cusp[1] * L0 / (C12 * cusp[0] + cusp[1] * (L0 - L1));
  } else {
    t8 = cusp[1] * (L0 - 1) / (C12 * (cusp[0] - 1) + cusp[1] * (L0 - L1));
    {
      let dL = L1 - L0;
      let dC = C12;
      let k_l = 0.3963377774 * a4 + 0.2158037573 * b4;
      let k_m = -0.1055613458 * a4 - 0.0638541728 * b4;
      let k_s = -0.0894841775 * a4 - 1.291485548 * b4;
      let l_dt = dL + dC * k_l;
      let m_dt = dL + dC * k_m;
      let s_dt = dL + dC * k_s;
      {
        let L2 = L0 * (1 - t8) + t8 * L1;
        let C4 = t8 * C12;
        let l_ = L2 + C4 * k_l;
        let m_ = L2 + C4 * k_m;
        let s_ = L2 + C4 * k_s;
        let l4 = l_ * l_ * l_;
        let m4 = m_ * m_ * m_;
        let s9 = s_ * s_ * s_;
        let ldt = 3 * l_dt * l_ * l_;
        let mdt = 3 * m_dt * m_ * m_;
        let sdt = 3 * s_dt * s_ * s_;
        let ldt2 = 6 * l_dt * l_dt * l_;
        let mdt2 = 6 * m_dt * m_dt * m_;
        let sdt2 = 6 * s_dt * s_dt * s_;
        let r11 = 4.0767416621 * l4 - 3.3077115913 * m4 + 0.2309699292 * s9 - 1;
        let r1 = 4.0767416621 * ldt - 3.3077115913 * mdt + 0.2309699292 * sdt;
        let r22 = 4.0767416621 * ldt2 - 3.3077115913 * mdt2 + 0.2309699292 * sdt2;
        let u_r = r1 / (r1 * r1 - 0.5 * r11 * r22);
        let t_r = -r11 * u_r;
        let g3 = -1.2684380046 * l4 + 2.6097574011 * m4 - 0.3413193965 * s9 - 1;
        let g1 = -1.2684380046 * ldt + 2.6097574011 * mdt - 0.3413193965 * sdt;
        let g22 = -1.2684380046 * ldt2 + 2.6097574011 * mdt2 - 0.3413193965 * sdt2;
        let u_g = g1 / (g1 * g1 - 0.5 * g3 * g22);
        let t_g = -g3 * u_g;
        let b5 = -0.0041960863 * l4 - 0.7034186147 * m4 + 1.707614701 * s9 - 1;
        let b1 = -0.0041960863 * ldt - 0.7034186147 * mdt + 1.707614701 * sdt;
        let b22 = -0.0041960863 * ldt2 - 0.7034186147 * mdt2 + 1.707614701 * sdt2;
        let u_b = b1 / (b1 * b1 - 0.5 * b5 * b22);
        let t_b = -b5 * u_b;
        t_r = u_r >= 0 ? t_r : 1e6;
        t_g = u_g >= 0 ? t_g : 1e6;
        t_b = u_b >= 0 ? t_b : 1e6;
        t8 += Math.min(t_r, Math.min(t_g, t_b));
      }
    }
  }
  return t8;
}
function get_ST_max(a_, b_, cusp = null) {
  if (!cusp) {
    cusp = find_cusp(a_, b_);
  }
  let L2 = cusp[0];
  let C4 = cusp[1];
  return [C4 / L2, C4 / (1 - L2)];
}
function get_Cs(L2, a_, b_) {
  let cusp = find_cusp(a_, b_);
  let C_max = find_gamut_intersection(a_, b_, L2, 1, L2, cusp);
  let ST_max = get_ST_max(a_, b_, cusp);
  let S_mid = 0.11516993 + 1 / (7.4477897 + 4.1590124 * b_ + a_ * (-2.19557347 + 1.75198401 * b_ + a_ * (-2.13704948 - 10.02301043 * b_ + a_ * (-4.24894561 + 5.38770819 * b_ + 4.69891013 * a_))));
  let T_mid = 0.11239642 + 1 / (1.6132032 - 0.68124379 * b_ + a_ * (0.40370612 + 0.90148123 * b_ + a_ * (-0.27087943 + 0.6122399 * b_ + a_ * (299215e-8 - 0.45399568 * b_ - 0.14661872 * a_))));
  let k5 = C_max / Math.min(L2 * ST_max[0], (1 - L2) * ST_max[1]);
  let C_a = L2 * S_mid;
  let C_b = (1 - L2) * T_mid;
  let C_mid = 0.9 * k5 * Math.sqrt(
    Math.sqrt(
      1 / (1 / (C_a * C_a * C_a * C_a) + 1 / (C_b * C_b * C_b * C_b))
    )
  );
  C_a = L2 * 0.4;
  C_b = (1 - L2) * 0.8;
  let C_0 = Math.sqrt(1 / (1 / (C_a * C_a) + 1 / (C_b * C_b)));
  return [C_0, C_mid, C_max];
}
var init_helpers = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsl/helpers.js"() {
    init_convertOklabToLrgb();
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsl/convertOklabToOkhsl.js
function convertOklabToOkhsl(lab2) {
  const l4 = lab2.l !== void 0 ? lab2.l : 0;
  const a4 = lab2.a !== void 0 ? lab2.a : 0;
  const b4 = lab2.b !== void 0 ? lab2.b : 0;
  const ret = { mode: "okhsl", l: toe(l4) };
  if (lab2.alpha !== void 0) {
    ret.alpha = lab2.alpha;
  }
  let c9 = Math.sqrt(a4 * a4 + b4 * b4);
  if (!c9) {
    ret.s = 0;
    return ret;
  }
  let [C_0, C_mid, C_max] = get_Cs(l4, a4 / c9, b4 / c9);
  let s9;
  if (c9 < C_mid) {
    let k_0 = 0;
    let k_1 = 0.8 * C_0;
    let k_2 = 1 - k_1 / C_mid;
    let t8 = (c9 - k_0) / (k_1 + k_2 * (c9 - k_0));
    s9 = t8 * 0.8;
  } else {
    let k_0 = C_mid;
    let k_1 = 0.2 * C_mid * C_mid * 1.25 * 1.25 / C_0;
    let k_2 = 1 - k_1 / (C_max - C_mid);
    let t8 = (c9 - k_0) / (k_1 + k_2 * (c9 - k_0));
    s9 = 0.8 + 0.2 * t8;
  }
  if (s9) {
    ret.s = s9;
    ret.h = normalizeHue_default(Math.atan2(b4, a4) * 180 / Math.PI);
  }
  return ret;
}
var init_convertOklabToOkhsl = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsl/convertOklabToOkhsl.js"() {
    init_normalizeHue();
    init_helpers();
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsl/convertOkhslToOklab.js
function convertOkhslToOklab(hsl3) {
  let h7 = hsl3.h !== void 0 ? hsl3.h : 0;
  let s9 = hsl3.s !== void 0 ? hsl3.s : 0;
  let l4 = hsl3.l !== void 0 ? hsl3.l : 0;
  const ret = { mode: "oklab", l: toe_inv(l4) };
  if (hsl3.alpha !== void 0) {
    ret.alpha = hsl3.alpha;
  }
  if (!s9 || l4 === 1) {
    ret.a = ret.b = 0;
    return ret;
  }
  let a_ = Math.cos(h7 / 180 * Math.PI);
  let b_ = Math.sin(h7 / 180 * Math.PI);
  let [C_0, C_mid, C_max] = get_Cs(ret.l, a_, b_);
  let t8, k_0, k_1, k_2;
  if (s9 < 0.8) {
    t8 = 1.25 * s9;
    k_0 = 0;
    k_1 = 0.8 * C_0;
    k_2 = 1 - k_1 / C_mid;
  } else {
    t8 = 5 * (s9 - 0.8);
    k_0 = C_mid;
    k_1 = 0.2 * C_mid * C_mid * 1.25 * 1.25 / C_0;
    k_2 = 1 - k_1 / (C_max - C_mid);
  }
  let C4 = k_0 + t8 * k_1 / (1 - k_2 * t8);
  ret.a = C4 * a_;
  ret.b = C4 * b_;
  return ret;
}
var init_convertOkhslToOklab = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsl/convertOkhslToOklab.js"() {
    init_helpers();
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsl/modeOkhsl.js
var modeOkhsl, modeOkhsl_default;
var init_modeOkhsl = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsl/modeOkhsl.js"() {
    init_convertRgbToOklab();
    init_convertOklabToRgb();
    init_convertOklabToOkhsl();
    init_convertOkhslToOklab();
    init_definition7();
    modeOkhsl = {
      ...definition_default7,
      mode: "okhsl",
      channels: ["h", "s", "l", "alpha"],
      parse: ["--okhsl"],
      serialize: "--okhsl",
      fromMode: {
        oklab: convertOklabToOkhsl,
        rgb: (c9) => convertOklabToOkhsl(convertRgbToOklab_default(c9))
      },
      toMode: {
        oklab: convertOkhslToOklab,
        rgb: (c9) => convertOklabToRgb_default(convertOkhslToOklab(c9))
      }
    };
    modeOkhsl_default = modeOkhsl;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsv/convertOklabToOkhsv.js
function convertOklabToOkhsv(lab2) {
  let l4 = lab2.l !== void 0 ? lab2.l : 0;
  let a4 = lab2.a !== void 0 ? lab2.a : 0;
  let b4 = lab2.b !== void 0 ? lab2.b : 0;
  let c9 = Math.sqrt(a4 * a4 + b4 * b4);
  let a_ = c9 ? a4 / c9 : 1;
  let b_ = c9 ? b4 / c9 : 1;
  let [S_max, T2] = get_ST_max(a_, b_);
  let S_0 = 0.5;
  let k5 = 1 - S_0 / S_max;
  let t8 = T2 / (c9 + l4 * T2);
  let L_v = t8 * l4;
  let C_v = t8 * c9;
  let L_vt = toe_inv(L_v);
  let C_vt = C_v * L_vt / L_v;
  let rgb_scale = convertOklabToLrgb_default({ l: L_vt, a: a_ * C_vt, b: b_ * C_vt });
  let scale_L = Math.cbrt(
    1 / Math.max(rgb_scale.r, rgb_scale.g, rgb_scale.b, 0)
  );
  l4 = l4 / scale_L;
  c9 = c9 / scale_L * toe(l4) / l4;
  l4 = toe(l4);
  const ret = {
    mode: "okhsv",
    s: c9 ? (S_0 + T2) * C_v / (T2 * S_0 + T2 * k5 * C_v) : 0,
    v: l4 ? l4 / L_v : 0
  };
  if (ret.s) {
    ret.h = normalizeHue_default(Math.atan2(b4, a4) * 180 / Math.PI);
  }
  if (lab2.alpha !== void 0) {
    ret.alpha = lab2.alpha;
  }
  return ret;
}
var init_convertOklabToOkhsv = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsv/convertOklabToOkhsv.js"() {
    init_normalizeHue();
    init_convertOklabToLrgb();
    init_helpers();
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsv/convertOkhsvToOklab.js
function convertOkhsvToOklab(hsv2) {
  const ret = { mode: "oklab" };
  if (hsv2.alpha !== void 0) {
    ret.alpha = hsv2.alpha;
  }
  const h7 = hsv2.h !== void 0 ? hsv2.h : 0;
  const s9 = hsv2.s !== void 0 ? hsv2.s : 0;
  const v4 = hsv2.v !== void 0 ? hsv2.v : 0;
  const a_ = Math.cos(h7 / 180 * Math.PI);
  const b_ = Math.sin(h7 / 180 * Math.PI);
  const [S_max, T2] = get_ST_max(a_, b_);
  const S_0 = 0.5;
  const k5 = 1 - S_0 / S_max;
  const L_v = 1 - s9 * S_0 / (S_0 + T2 - T2 * k5 * s9);
  const C_v = s9 * T2 * S_0 / (S_0 + T2 - T2 * k5 * s9);
  const L_vt = toe_inv(L_v);
  const C_vt = C_v * L_vt / L_v;
  const rgb_scale = convertOklabToLrgb_default({
    l: L_vt,
    a: a_ * C_vt,
    b: b_ * C_vt
  });
  const scale_L = Math.cbrt(
    1 / Math.max(rgb_scale.r, rgb_scale.g, rgb_scale.b, 0)
  );
  const L_new = toe_inv(v4 * L_v);
  const C4 = C_v * L_new / L_v;
  ret.l = L_new * scale_L;
  ret.a = C4 * a_ * scale_L;
  ret.b = C4 * b_ * scale_L;
  return ret;
}
var init_convertOkhsvToOklab = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsv/convertOkhsvToOklab.js"() {
    init_convertOklabToLrgb();
    init_helpers();
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsv/modeOkhsv.js
var modeOkhsv, modeOkhsv_default;
var init_modeOkhsv = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/okhsv/modeOkhsv.js"() {
    init_convertRgbToOklab();
    init_convertOklabToRgb();
    init_convertOklabToOkhsv();
    init_convertOkhsvToOklab();
    init_definition8();
    modeOkhsv = {
      ...definition_default8,
      mode: "okhsv",
      channels: ["h", "s", "v", "alpha"],
      parse: ["--okhsv"],
      serialize: "--okhsv",
      fromMode: {
        oklab: convertOklabToOkhsv,
        rgb: (c9) => convertOklabToOkhsv(convertRgbToOklab_default(c9))
      },
      toMode: {
        oklab: convertOkhsvToOklab,
        rgb: (c9) => convertOklabToRgb_default(convertOkhsvToOklab(c9))
      }
    };
    modeOkhsv_default = modeOkhsv;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklab/parseOklab.js
function parseOklab(color, parsed) {
  if (!parsed || parsed[0] !== "oklab") {
    return void 0;
  }
  const res = { mode: "oklab" };
  const [, l4, a4, b4, alpha] = parsed;
  if (l4.type === Tok.Hue || a4.type === Tok.Hue || b4.type === Tok.Hue) {
    return void 0;
  }
  if (l4.type !== Tok.None) {
    res.l = Math.min(
      Math.max(0, l4.type === Tok.Number ? l4.value : l4.value / 100),
      1
    );
  }
  if (a4.type !== Tok.None) {
    res.a = a4.type === Tok.Number ? a4.value : a4.value * 0.4 / 100;
  }
  if (b4.type !== Tok.None) {
    res.b = b4.type === Tok.Number ? b4.value : b4.value * 0.4 / 100;
  }
  if (alpha.type !== Tok.None) {
    res.alpha = Math.min(
      1,
      Math.max(
        0,
        alpha.type === Tok.Number ? alpha.value : alpha.value / 100
      )
    );
  }
  return res;
}
var parseOklab_default;
var init_parseOklab = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklab/parseOklab.js"() {
    init_parse2();
    parseOklab_default = parseOklab;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklab/definition.js
var definition20, definition_default20;
var init_definition20 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklab/definition.js"() {
    init_convertOklabToLrgb();
    init_convertLrgbToOklab();
    init_convertRgbToOklab();
    init_convertOklabToRgb();
    init_parseOklab();
    init_definition13();
    definition20 = {
      ...definition_default13,
      mode: "oklab",
      toMode: {
        lrgb: convertOklabToLrgb_default,
        rgb: convertOklabToRgb_default
      },
      fromMode: {
        lrgb: convertLrgbToOklab_default,
        rgb: convertRgbToOklab_default
      },
      ranges: {
        l: [0, 1],
        a: [-0.4, 0.4],
        b: [-0.4, 0.4]
      },
      parse: [parseOklab_default],
      serialize: (c9) => `oklab(${c9.l !== void 0 ? c9.l : "none"} ${c9.a !== void 0 ? c9.a : "none"} ${c9.b !== void 0 ? c9.b : "none"}${c9.alpha < 1 ? ` / ${c9.alpha}` : ""})`
    };
    definition_default20 = definition20;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklch/parseOklch.js
function parseOklch(color, parsed) {
  if (!parsed || parsed[0] !== "oklch") {
    return void 0;
  }
  const res = { mode: "oklch" };
  const [, l4, c9, h7, alpha] = parsed;
  if (l4.type !== Tok.None) {
    if (l4.type === Tok.Hue) {
      return void 0;
    }
    res.l = Math.min(
      Math.max(0, l4.type === Tok.Number ? l4.value : l4.value / 100),
      1
    );
  }
  if (c9.type !== Tok.None) {
    res.c = Math.max(
      0,
      c9.type === Tok.Number ? c9.value : c9.value * 0.4 / 100
    );
  }
  if (h7.type !== Tok.None) {
    if (h7.type === Tok.Percentage) {
      return void 0;
    }
    res.h = h7.value;
  }
  if (alpha.type !== Tok.None) {
    res.alpha = Math.min(
      1,
      Math.max(
        0,
        alpha.type === Tok.Number ? alpha.value : alpha.value / 100
      )
    );
  }
  return res;
}
var parseOklch_default;
var init_parseOklch = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklch/parseOklch.js"() {
    init_parse2();
    parseOklch_default = parseOklch;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklch/definition.js
var definition21, definition_default21;
var init_definition21 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/oklch/definition.js"() {
    init_definition15();
    init_convertLabToLch();
    init_convertLchToLab();
    init_convertOklabToRgb();
    init_convertRgbToOklab();
    init_parseOklch();
    definition21 = {
      ...definition_default15,
      mode: "oklch",
      toMode: {
        oklab: (c9) => convertLchToLab_default(c9, "oklab"),
        rgb: (c9) => convertOklabToRgb_default(convertLchToLab_default(c9, "oklab"))
      },
      fromMode: {
        rgb: (c9) => convertLabToLch_default(convertRgbToOklab_default(c9), "oklch"),
        oklab: (c9) => convertLabToLch_default(c9, "oklch")
      },
      parse: [parseOklch_default],
      serialize: (c9) => `oklch(${c9.l !== void 0 ? c9.l : "none"} ${c9.c !== void 0 ? c9.c : "none"} ${c9.h !== void 0 ? c9.h : "none"}${c9.alpha < 1 ? ` / ${c9.alpha}` : ""})`,
      ranges: {
        l: [0, 1],
        c: [0, 0.4],
        h: [0, 360]
      }
    };
    definition_default21 = definition21;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/p3/convertP3ToXyz65.js
var convertP3ToXyz65, convertP3ToXyz65_default;
var init_convertP3ToXyz65 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/p3/convertP3ToXyz65.js"() {
    init_convertRgbToLrgb();
    convertP3ToXyz65 = (rgb3) => {
      let { r: r11, g: g3, b: b4, alpha } = convertRgbToLrgb_default(rgb3);
      let res = {
        mode: "xyz65",
        x: 0.486570948648216 * r11 + 0.265667693169093 * g3 + 0.1982172852343625 * b4,
        y: 0.2289745640697487 * r11 + 0.6917385218365062 * g3 + 0.079286914093745 * b4,
        z: 0 * r11 + 0.0451133818589026 * g3 + 1.043944368900976 * b4
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertP3ToXyz65_default = convertP3ToXyz65;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/p3/convertXyz65ToP3.js
var convertXyz65ToP3, convertXyz65ToP3_default;
var init_convertXyz65ToP3 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/p3/convertXyz65ToP3.js"() {
    init_convertLrgbToRgb();
    convertXyz65ToP3 = ({ x: x3, y: y4, z: z2, alpha }) => {
      if (x3 === void 0) x3 = 0;
      if (y4 === void 0) y4 = 0;
      if (z2 === void 0) z2 = 0;
      let res = convertLrgbToRgb_default(
        {
          r: x3 * 2.4934969119414263 - y4 * 0.9313836179191242 - 0.402710784450717 * z2,
          g: x3 * -0.8294889695615749 + y4 * 1.7626640603183465 + 0.0236246858419436 * z2,
          b: x3 * 0.0358458302437845 - y4 * 0.0761723892680418 + 0.9568845240076871 * z2
        },
        "p3"
      );
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertXyz65ToP3_default = convertXyz65ToP3;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/p3/definition.js
var definition22, definition_default22;
var init_definition22 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/p3/definition.js"() {
    init_definition();
    init_convertP3ToXyz65();
    init_convertXyz65ToP3();
    init_convertRgbToXyz65();
    init_convertXyz65ToRgb();
    definition22 = {
      ...definition_default,
      mode: "p3",
      parse: ["display-p3"],
      serialize: "display-p3",
      fromMode: {
        rgb: (color) => convertXyz65ToP3_default(convertRgbToXyz65_default(color)),
        xyz65: convertXyz65ToP3_default
      },
      toMode: {
        rgb: (color) => convertXyz65ToRgb_default(convertP3ToXyz65_default(color)),
        xyz65: convertP3ToXyz65_default
      }
    };
    definition_default22 = definition22;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/prophoto/convertXyz50ToProphoto.js
var gamma2, convertXyz50ToProphoto, convertXyz50ToProphoto_default;
var init_convertXyz50ToProphoto = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/prophoto/convertXyz50ToProphoto.js"() {
    gamma2 = (v4) => {
      let abs2 = Math.abs(v4);
      if (abs2 >= 1 / 512) {
        return Math.sign(v4) * Math.pow(abs2, 1 / 1.8);
      }
      return 16 * v4;
    };
    convertXyz50ToProphoto = ({ x: x3, y: y4, z: z2, alpha }) => {
      if (x3 === void 0) x3 = 0;
      if (y4 === void 0) y4 = 0;
      if (z2 === void 0) z2 = 0;
      let res = {
        mode: "prophoto",
        r: gamma2(
          x3 * 1.3457868816471585 - y4 * 0.2555720873797946 - 0.0511018649755453 * z2
        ),
        g: gamma2(
          x3 * -0.5446307051249019 + y4 * 1.5082477428451466 + 0.0205274474364214 * z2
        ),
        b: gamma2(x3 * 0 + y4 * 0 + 1.2119675456389452 * z2)
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertXyz50ToProphoto_default = convertXyz50ToProphoto;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/prophoto/convertProphotoToXyz50.js
var linearize2, convertProphotoToXyz50, convertProphotoToXyz50_default;
var init_convertProphotoToXyz50 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/prophoto/convertProphotoToXyz50.js"() {
    linearize2 = (v4 = 0) => {
      let abs2 = Math.abs(v4);
      if (abs2 >= 16 / 512) {
        return Math.sign(v4) * Math.pow(abs2, 1.8);
      }
      return v4 / 16;
    };
    convertProphotoToXyz50 = (prophoto2) => {
      let r11 = linearize2(prophoto2.r);
      let g3 = linearize2(prophoto2.g);
      let b4 = linearize2(prophoto2.b);
      let res = {
        mode: "xyz50",
        x: 0.7977666449006423 * r11 + 0.1351812974005331 * g3 + 0.0313477341283922 * b4,
        y: 0.2880748288194013 * r11 + 0.7118352342418731 * g3 + 899369387256e-16 * b4,
        z: 0 * r11 + 0 * g3 + 0.8251046025104602 * b4
      };
      if (prophoto2.alpha !== void 0) {
        res.alpha = prophoto2.alpha;
      }
      return res;
    };
    convertProphotoToXyz50_default = convertProphotoToXyz50;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/prophoto/definition.js
var definition23, definition_default23;
var init_definition23 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/prophoto/definition.js"() {
    init_definition();
    init_convertXyz50ToProphoto();
    init_convertProphotoToXyz50();
    init_convertXyz50ToRgb();
    init_convertRgbToXyz50();
    definition23 = {
      ...definition_default,
      mode: "prophoto",
      parse: ["prophoto-rgb"],
      serialize: "prophoto-rgb",
      fromMode: {
        xyz50: convertXyz50ToProphoto_default,
        rgb: (color) => convertXyz50ToProphoto_default(convertRgbToXyz50_default(color))
      },
      toMode: {
        xyz50: convertProphotoToXyz50_default,
        rgb: (color) => convertXyz50ToRgb_default(convertProphotoToXyz50_default(color))
      }
    };
    definition_default23 = definition23;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rec2020/convertXyz65ToRec2020.js
var \u03B1, \u03B2, gamma3, convertXyz65ToRec2020, convertXyz65ToRec2020_default;
var init_convertXyz65ToRec2020 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rec2020/convertXyz65ToRec2020.js"() {
    \u03B1 = 1.09929682680944;
    \u03B2 = 0.018053968510807;
    gamma3 = (v4) => {
      const abs2 = Math.abs(v4);
      if (abs2 > \u03B2) {
        return (Math.sign(v4) || 1) * (\u03B1 * Math.pow(abs2, 0.45) - (\u03B1 - 1));
      }
      return 4.5 * v4;
    };
    convertXyz65ToRec2020 = ({ x: x3, y: y4, z: z2, alpha }) => {
      if (x3 === void 0) x3 = 0;
      if (y4 === void 0) y4 = 0;
      if (z2 === void 0) z2 = 0;
      let res = {
        mode: "rec2020",
        r: gamma3(
          x3 * 1.7166511879712683 - y4 * 0.3556707837763925 - 0.2533662813736599 * z2
        ),
        g: gamma3(
          x3 * -0.6666843518324893 + y4 * 1.6164812366349395 + 0.0157685458139111 * z2
        ),
        b: gamma3(
          x3 * 0.0176398574453108 - y4 * 0.0427706132578085 + 0.9421031212354739 * z2
        )
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertXyz65ToRec2020_default = convertXyz65ToRec2020;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rec2020/convertRec2020ToXyz65.js
var \u03B12, \u03B22, linearize3, convertRec2020ToXyz65, convertRec2020ToXyz65_default;
var init_convertRec2020ToXyz65 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rec2020/convertRec2020ToXyz65.js"() {
    \u03B12 = 1.09929682680944;
    \u03B22 = 0.018053968510807;
    linearize3 = (v4 = 0) => {
      let abs2 = Math.abs(v4);
      if (abs2 < \u03B22 * 4.5) {
        return v4 / 4.5;
      }
      return (Math.sign(v4) || 1) * Math.pow((abs2 + \u03B12 - 1) / \u03B12, 1 / 0.45);
    };
    convertRec2020ToXyz65 = (rec20202) => {
      let r11 = linearize3(rec20202.r);
      let g3 = linearize3(rec20202.g);
      let b4 = linearize3(rec20202.b);
      let res = {
        mode: "xyz65",
        x: 0.6369580483012911 * r11 + 0.1446169035862083 * g3 + 0.1688809751641721 * b4,
        y: 0.262700212011267 * r11 + 0.6779980715188708 * g3 + 0.059301716469862 * b4,
        z: 0 * r11 + 0.0280726930490874 * g3 + 1.0609850577107909 * b4
      };
      if (rec20202.alpha !== void 0) {
        res.alpha = rec20202.alpha;
      }
      return res;
    };
    convertRec2020ToXyz65_default = convertRec2020ToXyz65;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rec2020/definition.js
var definition24, definition_default24;
var init_definition24 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/rec2020/definition.js"() {
    init_definition();
    init_convertXyz65ToRec2020();
    init_convertRec2020ToXyz65();
    init_convertRgbToXyz65();
    init_convertXyz65ToRgb();
    definition24 = {
      ...definition_default,
      mode: "rec2020",
      fromMode: {
        xyz65: convertXyz65ToRec2020_default,
        rgb: (color) => convertXyz65ToRec2020_default(convertRgbToXyz65_default(color))
      },
      toMode: {
        xyz65: convertRec2020ToXyz65_default,
        rgb: (color) => convertXyz65ToRgb_default(convertRec2020ToXyz65_default(color))
      },
      parse: ["rec2020"],
      serialize: "rec2020"
    };
    definition_default24 = definition24;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyb/constants.js
var bias, bias_cbrt;
var init_constants9 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyb/constants.js"() {
    bias = 0.0037930732552754493;
    bias_cbrt = Math.cbrt(bias);
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyb/convertRgbToXyb.js
var transfer, convertRgbToXyb, convertRgbToXyb_default;
var init_convertRgbToXyb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyb/convertRgbToXyb.js"() {
    init_convertRgbToLrgb();
    init_constants9();
    transfer = (v4) => Math.cbrt(v4) - bias_cbrt;
    convertRgbToXyb = (color) => {
      const { r: r11, g: g3, b: b4, alpha } = convertRgbToLrgb_default(color);
      const l4 = transfer(0.3 * r11 + 0.622 * g3 + 0.078 * b4 + bias);
      const m4 = transfer(0.23 * r11 + 0.692 * g3 + 0.078 * b4 + bias);
      const s9 = transfer(
        0.2434226892454782 * r11 + 0.2047674442449682 * g3 + 0.5518098665095535 * b4 + bias
      );
      const res = {
        mode: "xyb",
        x: (l4 - m4) / 2,
        y: (l4 + m4) / 2,
        /* Apply default chroma from luma (subtract Y from B) */
        b: s9 - (l4 + m4) / 2
      };
      if (alpha !== void 0) res.alpha = alpha;
      return res;
    };
    convertRgbToXyb_default = convertRgbToXyb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyb/convertXybToRgb.js
var transfer2, convertXybToRgb, convertXybToRgb_default;
var init_convertXybToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyb/convertXybToRgb.js"() {
    init_convertLrgbToRgb();
    init_constants9();
    transfer2 = (v4) => Math.pow(v4 + bias_cbrt, 3);
    convertXybToRgb = ({ x: x3, y: y4, b: b4, alpha }) => {
      if (x3 === void 0) x3 = 0;
      if (y4 === void 0) y4 = 0;
      if (b4 === void 0) b4 = 0;
      const l4 = transfer2(x3 + y4) - bias;
      const m4 = transfer2(y4 - x3) - bias;
      const s9 = transfer2(b4 + y4) - bias;
      const res = convertLrgbToRgb_default({
        r: 11.031566904639861 * l4 - 9.866943908131562 * m4 - 0.16462299650829934 * s9,
        g: -3.2541473810744237 * l4 + 4.418770377582723 * m4 - 0.16462299650829934 * s9,
        b: -3.6588512867136815 * l4 + 2.7129230459360922 * m4 + 1.9459282407775895 * s9
      });
      if (alpha !== void 0) res.alpha = alpha;
      return res;
    };
    convertXybToRgb_default = convertXybToRgb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyb/definition.js
var definition25, definition_default25;
var init_definition25 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyb/definition.js"() {
    init_linear();
    init_alpha();
    init_convertRgbToXyb();
    init_convertXybToRgb();
    definition25 = {
      mode: "xyb",
      channels: ["x", "y", "b", "alpha"],
      parse: ["--xyb"],
      serialize: "--xyb",
      toMode: {
        rgb: convertXybToRgb_default
      },
      fromMode: {
        rgb: convertRgbToXyb_default
      },
      ranges: {
        x: [-0.0154, 0.0281],
        y: [0, 0.8453],
        b: [-0.2778, 0.388]
      },
      interpolate: {
        x: interpolatorLinear,
        y: interpolatorLinear,
        b: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      }
    };
    definition_default25 = definition25;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz50/definition.js
var definition26, definition_default26;
var init_definition26 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz50/definition.js"() {
    init_convertXyz50ToRgb();
    init_convertXyz50ToLab();
    init_convertRgbToXyz50();
    init_convertLabToXyz50();
    init_linear();
    init_alpha();
    definition26 = {
      mode: "xyz50",
      parse: ["xyz-d50"],
      serialize: "xyz-d50",
      toMode: {
        rgb: convertXyz50ToRgb_default,
        lab: convertXyz50ToLab_default
      },
      fromMode: {
        rgb: convertRgbToXyz50_default,
        lab: convertLabToXyz50_default
      },
      channels: ["x", "y", "z", "alpha"],
      ranges: {
        x: [0, 0.964],
        y: [0, 0.999],
        z: [0, 0.825]
      },
      interpolate: {
        x: interpolatorLinear,
        y: interpolatorLinear,
        z: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      }
    };
    definition_default26 = definition26;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz65/convertXyz65ToXyz50.js
var convertXyz65ToXyz50, convertXyz65ToXyz50_default;
var init_convertXyz65ToXyz50 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz65/convertXyz65ToXyz50.js"() {
    convertXyz65ToXyz50 = (xyz652) => {
      let { x: x3, y: y4, z: z2, alpha } = xyz652;
      if (x3 === void 0) x3 = 0;
      if (y4 === void 0) y4 = 0;
      if (z2 === void 0) z2 = 0;
      let res = {
        mode: "xyz50",
        x: 1.0479298208405488 * x3 + 0.0229467933410191 * y4 - 0.0501922295431356 * z2,
        y: 0.0296278156881593 * x3 + 0.990434484573249 * y4 - 0.0170738250293851 * z2,
        z: -0.0092430581525912 * x3 + 0.0150551448965779 * y4 + 0.7518742899580008 * z2
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertXyz65ToXyz50_default = convertXyz65ToXyz50;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz65/convertXyz50ToXyz65.js
var convertXyz50ToXyz65, convertXyz50ToXyz65_default;
var init_convertXyz50ToXyz65 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz65/convertXyz50ToXyz65.js"() {
    convertXyz50ToXyz65 = (xyz502) => {
      let { x: x3, y: y4, z: z2, alpha } = xyz502;
      if (x3 === void 0) x3 = 0;
      if (y4 === void 0) y4 = 0;
      if (z2 === void 0) z2 = 0;
      let res = {
        mode: "xyz65",
        x: 0.9554734527042182 * x3 - 0.0230985368742614 * y4 + 0.0632593086610217 * z2,
        y: -0.0283697069632081 * x3 + 1.0099954580058226 * y4 + 0.021041398966943 * z2,
        z: 0.0123140016883199 * x3 - 0.0205076964334779 * y4 + 1.3303659366080753 * z2
      };
      if (alpha !== void 0) {
        res.alpha = alpha;
      }
      return res;
    };
    convertXyz50ToXyz65_default = convertXyz50ToXyz65;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz65/definition.js
var definition27, definition_default27;
var init_definition27 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/xyz65/definition.js"() {
    init_convertXyz65ToRgb();
    init_convertRgbToXyz65();
    init_convertXyz65ToXyz50();
    init_convertXyz50ToXyz65();
    init_linear();
    init_alpha();
    definition27 = {
      mode: "xyz65",
      toMode: {
        rgb: convertXyz65ToRgb_default,
        xyz50: convertXyz65ToXyz50_default
      },
      fromMode: {
        rgb: convertRgbToXyz65_default,
        xyz50: convertXyz50ToXyz65_default
      },
      ranges: {
        x: [0, 0.95],
        y: [0, 1],
        z: [0, 1.088]
      },
      channels: ["x", "y", "z", "alpha"],
      parse: ["xyz", "xyz-d65"],
      serialize: "xyz-d65",
      interpolate: {
        x: interpolatorLinear,
        y: interpolatorLinear,
        z: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      }
    };
    definition_default27 = definition27;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/yiq/convertRgbToYiq.js
var convertRgbToYiq, convertRgbToYiq_default;
var init_convertRgbToYiq = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/yiq/convertRgbToYiq.js"() {
    convertRgbToYiq = ({ r: r11, g: g3, b: b4, alpha }) => {
      if (r11 === void 0) r11 = 0;
      if (g3 === void 0) g3 = 0;
      if (b4 === void 0) b4 = 0;
      const res = {
        mode: "yiq",
        y: 0.29889531 * r11 + 0.58662247 * g3 + 0.11448223 * b4,
        i: 0.59597799 * r11 - 0.2741761 * g3 - 0.32180189 * b4,
        q: 0.21147017 * r11 - 0.52261711 * g3 + 0.31114694 * b4
      };
      if (alpha !== void 0) res.alpha = alpha;
      return res;
    };
    convertRgbToYiq_default = convertRgbToYiq;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/yiq/convertYiqToRgb.js
var convertYiqToRgb, convertYiqToRgb_default;
var init_convertYiqToRgb = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/yiq/convertYiqToRgb.js"() {
    convertYiqToRgb = ({ y: y4, i: i10, q, alpha }) => {
      if (y4 === void 0) y4 = 0;
      if (i10 === void 0) i10 = 0;
      if (q === void 0) q = 0;
      const res = {
        mode: "rgb",
        r: y4 + 0.95608445 * i10 + 0.6208885 * q,
        g: y4 - 0.27137664 * i10 - 0.6486059 * q,
        b: y4 - 1.10561724 * i10 + 1.70250126 * q
      };
      if (alpha !== void 0) res.alpha = alpha;
      return res;
    };
    convertYiqToRgb_default = convertYiqToRgb;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/yiq/definition.js
var definition28, definition_default28;
var init_definition28 = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/yiq/definition.js"() {
    init_convertRgbToYiq();
    init_convertYiqToRgb();
    init_linear();
    init_alpha();
    definition28 = {
      mode: "yiq",
      toMode: {
        rgb: convertYiqToRgb_default
      },
      fromMode: {
        rgb: convertRgbToYiq_default
      },
      channels: ["y", "i", "q", "alpha"],
      parse: ["--yiq"],
      serialize: "--yiq",
      ranges: {
        i: [-0.595, 0.595],
        q: [-0.522, 0.522]
      },
      interpolate: {
        y: interpolatorLinear,
        i: interpolatorLinear,
        q: interpolatorLinear,
        alpha: { use: interpolatorLinear, fixup: fixupAlpha }
      }
    };
    definition_default28 = definition28;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/round.js
var r10, round, round_default;
var init_round = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/round.js"() {
    r10 = (value, precision) => Math.round(value * (precision = Math.pow(10, precision))) / precision;
    round = (precision = 4) => (value) => typeof value === "number" ? r10(value, precision) : value;
    round_default = round;
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/formatter.js
var twoDecimals, clamp, fixup, rgb, hsl, serializeHex, formatHex;
var init_formatter = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/formatter.js"() {
    init_converter();
    init_round();
    twoDecimals = round_default(2);
    clamp = (value) => Math.max(0, Math.min(1, value || 0));
    fixup = (value) => Math.round(clamp(value) * 255);
    rgb = converter_default("rgb");
    hsl = converter_default("hsl");
    serializeHex = (color) => {
      if (color === void 0) {
        return void 0;
      }
      let r11 = fixup(color.r);
      let g3 = fixup(color.g);
      let b4 = fixup(color.b);
      return "#" + (1 << 24 | r11 << 16 | g3 << 8 | b4).toString(16).slice(1);
    };
    formatHex = (c9) => serializeHex(rgb(c9));
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/wcag.js
function luminance(color) {
  let c9 = converter_default("lrgb")(color);
  return 0.2126 * c9.r + 0.7152 * c9.g + 0.0722 * c9.b;
}
function contrast(a4, b4) {
  let L1 = luminance(a4);
  let L2 = luminance(b4);
  return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
}
var init_wcag = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/wcag.js"() {
    init_converter();
  }
});

// ../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/index.js
var a98, cubehelix, dlab, dlch, hsi, hsl2, hsv, hwb, itp, jab, jch, lab, lab65, lch, lch65, lchuv, lrgb, luv, okhsl, okhsv, oklab, oklch, p32, prophoto, rec2020, rgb2, xyb, xyz50, xyz65, yiq;
var init_src = __esm({
  "../frontend/node_modules/.pnpm/culori@4.0.2/node_modules/culori/src/index.js"() {
    init_definition2();
    init_definition3();
    init_definition4();
    init_definition5();
    init_definition6();
    init_definition7();
    init_definition8();
    init_definition9();
    init_definition10();
    init_definition11();
    init_definition12();
    init_definition13();
    init_definition14();
    init_definition15();
    init_definition16();
    init_definition17();
    init_definition18();
    init_definition19();
    init_modeOkhsl();
    init_modeOkhsv();
    init_definition20();
    init_definition21();
    init_definition22();
    init_definition23();
    init_definition24();
    init_definition();
    init_definition25();
    init_definition26();
    init_definition27();
    init_definition28();
    init_modes();
    init_formatter();
    init_parse2();
    init_wcag();
    a98 = useMode(definition_default2);
    cubehelix = useMode(definition_default3);
    dlab = useMode(definition_default4);
    dlch = useMode(definition_default5);
    hsi = useMode(definition_default6);
    hsl2 = useMode(definition_default7);
    hsv = useMode(definition_default8);
    hwb = useMode(definition_default9);
    itp = useMode(definition_default10);
    jab = useMode(definition_default11);
    jch = useMode(definition_default12);
    lab = useMode(definition_default13);
    lab65 = useMode(definition_default14);
    lch = useMode(definition_default15);
    lch65 = useMode(definition_default16);
    lchuv = useMode(definition_default17);
    lrgb = useMode(definition_default18);
    luv = useMode(definition_default19);
    okhsl = useMode(modeOkhsl_default);
    okhsv = useMode(modeOkhsv_default);
    oklab = useMode(definition_default20);
    oklch = useMode(definition_default21);
    p32 = useMode(definition_default22);
    prophoto = useMode(definition_default23);
    rec2020 = useMode(definition_default24);
    rgb2 = useMode(definition_default);
    xyb = useMode(definition_default25);
    xyz50 = useMode(definition_default26);
    xyz65 = useMode(definition_default27);
    yiq = useMode(definition_default28);
  }
});

// frontend/src/common/color/hex.ts
var expandHex, hexBlend, cssColorToHex;
var init_hex = __esm({
  "frontend/src/common/color/hex.ts"() {
    init_src();
    expandHex = (hex2) => {
      const color = parse_default(hex2);
      if (!color) {
        throw new Error(`Invalid hex color: ${hex2}`);
      }
      const formattedColor = formatHex(color);
      if (!formattedColor) {
        throw new Error(`Could not format hex color: ${hex2}`);
      }
      return formattedColor.replace("#", "");
    };
    hexBlend = (c1, c22, blend = 50) => {
      c1 = expandHex(c1);
      c22 = expandHex(c22);
      let color = "";
      for (let i10 = 0; i10 <= 5; i10 += 2) {
        const h1 = parseInt(c1.substring(i10, i10 + 2), 16);
        const h22 = parseInt(c22.substring(i10, i10 + 2), 16);
        const hex2 = Math.floor(h22 + (h1 - h22) * (blend / 100)).toString(16).padStart(2, "0");
        color += hex2;
      }
      return `#${color}`;
    };
    cssColorToHex = (color) => {
      const parsed = parse_default(color.trim());
      return parsed && (parsed.alpha ?? 1) === 1 ? formatHex(parsed) : void 0;
    };
  }
});

// frontend/src/common/color/compute-color.ts
var init_compute_color = __esm({
  "frontend/src/common/color/compute-color.ts"() {
  }
});

// frontend/src/common/color/convert-color.ts
var rgb_hex, hex2rgb, rgb2hex, Xn, Yn, Zn, t0, t1, t22, t32, rgb_xyz, xyz_lab, xyz_rgb, lab_xyz, rgb2xyz, rgb2lab, lab2rgb, lab2hex;
var init_convert_color = __esm({
  "frontend/src/common/color/convert-color.ts"() {
    init_color_name();
    init_hex();
    init_compute_color();
    rgb_hex = (component) => {
      const hex2 = Math.round(Math.min(Math.max(component, 0), 255)).toString(16);
      return hex2.length === 1 ? `0${hex2}` : hex2;
    };
    hex2rgb = (hex2) => {
      hex2 = expandHex(hex2);
      return [
        parseInt(hex2.substring(0, 2), 16),
        parseInt(hex2.substring(2, 4), 16),
        parseInt(hex2.substring(4, 6), 16)
      ];
    };
    rgb2hex = (rgb3) => `#${rgb_hex(rgb3[0])}${rgb_hex(rgb3[1])}${rgb_hex(rgb3[2])}`;
    Xn = 0.95047;
    Yn = 1;
    Zn = 1.08883;
    t0 = 0.137931034;
    t1 = 0.206896552;
    t22 = 0.12841855;
    t32 = 8856452e-9;
    rgb_xyz = (r11) => {
      r11 /= 255;
      if (r11 <= 0.04045) {
        return r11 / 12.92;
      }
      return ((r11 + 0.055) / 1.055) ** 2.4;
    };
    xyz_lab = (t8) => {
      if (t8 > t32) {
        return t8 ** (1 / 3);
      }
      return t8 / t22 + t0;
    };
    xyz_rgb = (r11) => 255 * (r11 <= 304e-5 ? 12.92 * r11 : 1.055 * r11 ** (1 / 2.4) - 0.055);
    lab_xyz = (t8) => t8 > t1 ? t8 * t8 * t8 : t22 * (t8 - t0);
    rgb2xyz = (rgb3) => {
      let [r11, g3, b4] = rgb3;
      r11 = rgb_xyz(r11);
      g3 = rgb_xyz(g3);
      b4 = rgb_xyz(b4);
      const x3 = xyz_lab((0.4124564 * r11 + 0.3575761 * g3 + 0.1804375 * b4) / Xn);
      const y4 = xyz_lab((0.2126729 * r11 + 0.7151522 * g3 + 0.072175 * b4) / Yn);
      const z2 = xyz_lab((0.0193339 * r11 + 0.119192 * g3 + 0.9503041 * b4) / Zn);
      return [x3, y4, z2];
    };
    rgb2lab = (rgb3) => {
      const [x3, y4, z2] = rgb2xyz(rgb3);
      const l4 = 116 * y4 - 16;
      return [l4 < 0 ? 0 : l4, 500 * (x3 - y4), 200 * (y4 - z2)];
    };
    lab2rgb = (lab2) => {
      const [l4, a4, b4] = lab2;
      let y4 = (l4 + 16) / 116;
      let x3 = isNaN(a4) ? y4 : y4 + a4 / 500;
      let z2 = isNaN(b4) ? y4 : y4 - b4 / 200;
      y4 = Yn * lab_xyz(y4);
      x3 = Xn * lab_xyz(x3);
      z2 = Zn * lab_xyz(z2);
      const r11 = Math.round(xyz_rgb(3.2404542 * x3 - 1.5371385 * y4 - 0.4985314 * z2));
      const g3 = Math.round(xyz_rgb(-0.969266 * x3 + 1.8760108 * y4 + 0.041556 * z2));
      const b_ = Math.round(xyz_rgb(0.0556434 * x3 - 0.2040259 * y4 + 1.0572252 * z2));
      return [r11, g3, b_];
    };
    lab2hex = (lab2) => {
      const rgb3 = lab2rgb(lab2);
      return rgb2hex(rgb3);
    };
  }
});

// frontend/src/common/color/lab.ts
var labDarken, labBrighten;
var init_lab = __esm({
  "frontend/src/common/color/lab.ts"() {
    labDarken = (lab2, amount = 1) => [
      lab2[0] - 18 * amount,
      lab2[1],
      lab2[2]
    ];
    labBrighten = (lab2, amount = 1) => labDarken(lab2, -amount);
  }
});

// frontend/src/common/color/palette.ts
var MIN_LUMINANCE, MAX_LUMINANCE, normalizeLuminance, generateColorPalette;
var init_palette = __esm({
  "frontend/src/common/color/palette.ts"() {
    init_src();
    MIN_LUMINANCE = 0.3;
    MAX_LUMINANCE = 0.6;
    normalizeLuminance = (color) => {
      const baseOklch = oklch(color);
      if (baseOklch === void 0) {
        throw new Error("Invalid color provided");
      }
      const luminance2 = luminance(baseOklch);
      if (luminance2 >= MIN_LUMINANCE && luminance2 <= MAX_LUMINANCE) {
        return color;
      }
      const targetLuminance = luminance2 < MIN_LUMINANCE ? MIN_LUMINANCE : MAX_LUMINANCE;
      function findLightness(lowL = 0, highL = 1, iterations = 10) {
        if (iterations <= 0) {
          return (lowL + highL) / 2;
        }
        const midL = (lowL + highL) / 2;
        const testColor = { ...baseOklch, l: midL };
        const testLuminance = luminance(testColor);
        if (Math.abs(testLuminance - targetLuminance) < 0.01) {
          return midL;
        }
        if (testLuminance < targetLuminance) {
          return findLightness(midL, highL, iterations - 1);
        }
        return findLightness(lowL, midL, iterations - 1);
      }
      baseOklch.l = findLightness();
      return formatHex(baseOklch) || color;
    };
    generateColorPalette = (baseColor, label, steps = [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95]) => {
      const baseOklch = oklch(baseColor);
      if (baseOklch === void 0) {
        throw new Error("Invalid base color provided");
      }
      return steps.map((step) => {
        const name = `ha-color-${label}-${String(step).padStart(2, "0")}`;
        if (step === 50) {
          return [name, formatHex(baseOklch)];
        }
        if (step < 50) {
          const darkFactor = step / 50;
          const darker = {
            ...baseOklch,
            l: baseOklch.l * darkFactor,
            // darkening
            c: baseOklch.c * (0.9 + 0.1 * darkFactor)
            // Slightly adjust chroma
          };
          return [name, formatHex(darker)];
        }
        const lightFactor = (step - 50) / 45;
        const lighter = {
          ...baseOklch,
          l: Math.min(1, baseOklch.l + (1 - baseOklch.l) * lightFactor),
          // Increase lightness
          c: baseOklch.c * Math.max(0, 1 - lightFactor * 0.7)
          // Gradually reduce chroma
        };
        return [name, formatHex(lighter)];
      });
    };
  }
});

// frontend/src/common/color/rgb.ts
var rgbContrast;
var init_rgb = __esm({
  "frontend/src/common/color/rgb.ts"() {
    init_src();
    init_convert_color();
    rgbContrast = (color1, color2) => contrast(
      {
        mode: "rgb",
        r: color1[0] / 255,
        g: color1[1] / 255,
        b: color1[2] / 255
      },
      {
        mode: "rgb",
        r: color2[0] / 255,
        g: color2[1] / 255,
        b: color2[2] / 255
      }
    );
  }
});

// frontend/src/common/dom/apply_themes_on_element.ts
var PROCESSED_THEMES, applyThemesOnElement, getPrimaryPaletteRules, getUserColorRules, processTheme;
var init_apply_themes_on_element = __esm({
  "frontend/src/common/dom/apply_themes_on_element.ts"() {
    init_ws_themes();
    init_color();
    init_semantic_globals2();
    init_theme();
    init_convert_color();
    init_hex();
    init_lab();
    init_palette();
    init_rgb();
    PROCESSED_THEMES = {};
    applyThemesOnElement = (element, themes, selectedTheme, themeSettings, main) => {
      const themeToApply = selectedTheme || (main ? themes.theme : void 0);
      const darkMode = themeSettings?.dark !== void 0 ? themeSettings.dark : themes?.darkMode || false;
      let cacheKey = themeToApply;
      let themeRules = {};
      if (themeToApply && darkMode) {
        cacheKey = `${cacheKey}__dark`;
        themeRules = { ...darkSemanticVariables, ...darkColorVariables };
      }
      const isDefaultTheme = themeToApply === "default";
      const customTheme = themeToApply && !isDefaultTheme ? themes.themes[themeToApply] : void 0;
      const customThemeRules = customTheme ? getThemeVariables(customTheme, darkMode) : void 0;
      const primaryColor = isDefaultTheme || customThemeRules && !themeDefinesColor(customThemeRules, "primary") ? themeSettings?.primaryColor : void 0;
      const accentColor = isDefaultTheme || customThemeRules && !themeDefinesColor(customThemeRules, "accent") ? themeSettings?.accentColor : void 0;
      if (primaryColor) {
        cacheKey = `${cacheKey}__primary_${primaryColor}`;
      }
      if (accentColor) {
        cacheKey = `${cacheKey}__accent_${accentColor}`;
      }
      themeRules = {
        ...themeRules,
        ...getUserColorRules(primaryColor, accentColor, isDefaultTheme && darkMode)
      };
      if (isDefaultTheme && element.__themes?.cacheKey === cacheKey) {
        return;
      }
      const themePrimaryColor = customThemeRules?.["primary-color"] && !themeDefinesPrimaryPalette(customThemeRules) ? cssColorToHex(customThemeRules["primary-color"]) : void 0;
      if (themePrimaryColor) {
        themeRules = {
          ...themeRules,
          ...getPrimaryPaletteRules(normalizeLuminance(themePrimaryColor))
        };
      }
      if (customThemeRules) {
        themeRules = { ...themeRules, ...customThemeRules };
      }
      if (!element.__themes?.keys && !Object.keys(themeRules).length) {
        return;
      }
      const newTheme = Object.keys(themeRules).length && cacheKey ? PROCESSED_THEMES[cacheKey] || processTheme(cacheKey, themeRules) : void 0;
      const styles = { ...element.__themes?.keys, ...newTheme?.styles };
      element.__themes = { cacheKey, keys: newTheme?.keys };
      for (const s9 in styles) {
        if (s9 === null) {
          element.style.removeProperty(s9);
        } else {
          element.style.setProperty(s9, styles[s9]);
        }
      }
    };
    getPrimaryPaletteRules = (primaryColor) => {
      const rules = {};
      const labPrimaryColor = rgb2lab(hex2rgb(primaryColor));
      generateColorPalette(primaryColor, "primary").forEach(([key, color]) => {
        rules[key] = color;
      });
      rules["light-primary-color"] = rgb2hex(lab2rgb(labBrighten(labPrimaryColor)));
      rules["dark-primary-color"] = lab2hex(labDarken(labPrimaryColor));
      rules["darker-primary-color"] = lab2hex(labDarken(labPrimaryColor, 2));
      return rules;
    };
    getUserColorRules = (primaryColor, accentColor, tintHeader) => {
      const rules = {};
      if (primaryColor) {
        if (tintHeader) {
          rules["app-header-background-color"] = hexBlend(
            primaryColor,
            "#121212",
            8
          );
        }
        Object.assign(rules, getPrimaryPaletteRules(primaryColor));
        rules["primary-color"] = primaryColor;
        rules["text-primary-color"] = rgbContrast(hex2rgb(primaryColor), [33, 33, 33]) < 6 ? "#fff" : "#212121";
        rules["text-light-primary-color"] = rgbContrast(hex2rgb(rules["light-primary-color"]), [33, 33, 33]) < 6 ? "#fff" : "#212121";
        rules["state-icon-color"] = rules["dark-primary-color"];
      }
      if (accentColor) {
        rules["accent-color"] = accentColor;
        const rgbAccentColor = hex2rgb(accentColor);
        rules["text-accent-color"] = rgbContrast(rgbAccentColor, [33, 33, 33]) < 6 ? "#fff" : "#212121";
      }
      return rules;
    };
    processTheme = (cacheKey, theme) => {
      if (!theme || !Object.keys(theme).length) {
        return void 0;
      }
      const combinedTheme = {
        ...derivedStyles,
        ...theme
      };
      const styles = {};
      const keys = {};
      for (const key of Object.keys(combinedTheme)) {
        const prefixedKey = `--${key}`;
        const value = String(combinedTheme[key]);
        styles[prefixedKey] = value;
        keys[prefixedKey] = "";
        if (!value.startsWith("#")) {
          continue;
        }
        const rgbKey = `rgb-${key}`;
        if (combinedTheme[rgbKey] !== void 0) {
          continue;
        }
        try {
          const rgbValue = hex2rgb(value).join(",");
          const prefixedRgbKey = `--${rgbKey}`;
          styles[prefixedRgbKey] = rgbValue;
          keys[prefixedRgbKey] = "";
        } catch (_err) {
          continue;
        }
      }
      PROCESSED_THEMES[cacheKey] = { styles, keys };
      return { styles, keys };
    };
  }
});

// frontend/src/common/dom/stop_propagation.ts
var stopPropagation;
var init_stop_propagation = __esm({
  "frontend/src/common/dom/stop_propagation.ts"() {
    stopPropagation = (ev) => ev.stopPropagation();
  }
});

// frontend/src/common/entity/supports-feature.ts
var supportsFeature, supportsFeatureFromAttributes;
var init_supports_feature = __esm({
  "frontend/src/common/entity/supports-feature.ts"() {
    supportsFeature = (stateObj, feature) => supportsFeatureFromAttributes(stateObj.attributes, feature);
    supportsFeatureFromAttributes = (attributes, feature) => (
      // eslint-disable-next-line no-bitwise
      (attributes.supported_features & feature) !== 0
    );
  }
});

// frontend/src/common/string/is_ip_address.ts
var DEC_OCTET, IPV4, H16, LS32, IPV6, IPV4_PREFIX, IPV6_PREFIX, IP_ADDRESS_PATTERN, IP_ADDRESS_OR_NETWORK_PATTERN, anchored, ipv4Regexp, ipv6Regexp;
var init_is_ip_address = __esm({
  "frontend/src/common/string/is_ip_address.ts"() {
    DEC_OCTET = "(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])";
    IPV4 = `(?:${DEC_OCTET}\\.){3}${DEC_OCTET}`;
    H16 = "[0-9a-fA-F]{1,4}";
    LS32 = `(?:${H16}:${H16}|${IPV4})`;
    IPV6 = `(?:${[
      `(?:${H16}:){6}${LS32}`,
      `::(?:${H16}:){5}${LS32}`,
      `(?:${H16})?::(?:${H16}:){4}${LS32}`,
      `(?:(?:${H16}:){0,1}${H16})?::(?:${H16}:){3}${LS32}`,
      `(?:(?:${H16}:){0,2}${H16})?::(?:${H16}:){2}${LS32}`,
      `(?:(?:${H16}:){0,3}${H16})?::${H16}:${LS32}`,
      `(?:(?:${H16}:){0,4}${H16})?::${LS32}`,
      `(?:(?:${H16}:){0,5}${H16})?::${H16}`,
      `(?:(?:${H16}:){0,6}${H16})?::`
    ].join("|")})`;
    IPV4_PREFIX = "(?:3[0-2]|[12]?[0-9])";
    IPV6_PREFIX = "(?:12[0-8]|1[01][0-9]|[1-9]?[0-9])";
    IP_ADDRESS_PATTERN = `${IPV4}|${IPV6}`;
    IP_ADDRESS_OR_NETWORK_PATTERN = `${IPV4}(?:/${IPV4_PREFIX})?|${IPV6}(?:/${IPV6_PREFIX})?`;
    anchored = (pattern) => new RegExp(`^(?:${pattern})$`);
    ipv4Regexp = anchored(IPV4);
    ipv6Regexp = anchored(IPV6);
  }
});

// frontend/src/common/string/compare.ts
var collator, caseInsensitiveCollator, fallbackStringCompare, stringCompare, caseInsensitiveStringCompare;
var init_compare = __esm({
  "frontend/src/common/string/compare.ts"() {
    init_memoize_one_esm();
    init_is_ip_address();
    collator = memoizeOne(
      (language) => new Intl.Collator(language, { numeric: true })
    );
    caseInsensitiveCollator = memoizeOne(
      (language) => new Intl.Collator(language, { sensitivity: "accent", numeric: true })
    );
    fallbackStringCompare = (a4, b4) => {
      if (a4 < b4) {
        return -1;
      }
      if (a4 > b4) {
        return 1;
      }
      return 0;
    };
    stringCompare = (a4, b4, language = void 0) => {
      if (Intl?.Collator) {
        return collator(language).compare(a4, b4);
      }
      return fallbackStringCompare(a4, b4);
    };
    caseInsensitiveStringCompare = (a4, b4, language = void 0) => {
      if (Intl?.Collator) {
        return caseInsensitiveCollator(language).compare(a4, b4);
      }
      return fallbackStringCompare(a4.toLowerCase(), b4.toLowerCase());
    };
  }
});

// stc-empty:components/ha-card
var init_ha_card = __esm({
  "stc-empty:components/ha-card"() {
  }
});

// stc-empty:components/ha-checkbox
var init_ha_checkbox = __esm({
  "stc-empty:components/ha-checkbox"() {
  }
});

// stc-empty:components/ha-dropdown
var init_ha_dropdown = __esm({
  "stc-empty:components/ha-dropdown"() {
  }
});

// stc-empty:components/ha-dropdown-item
var init_ha_dropdown_item = __esm({
  "stc-empty:components/ha-dropdown-item"() {
  }
});

// stc-empty:components/ha-icon-button
var init_ha_icon_button = __esm({
  "stc-empty:components/ha-icon-button"() {
  }
});

// stc-empty:components/ha-markdown-element
var init_ha_markdown_element = __esm({
  "stc-empty:components/ha-markdown-element"() {
  }
});

// stc-empty:components/ha-relative-time
var init_ha_relative_time = __esm({
  "stc-empty:components/ha-relative-time"() {
  }
});

// ../frontend/node_modules/.pnpm/sortablejs@1.15.7_patch_has_5a95da8a1e50240d3b3f89f2dddc1326/node_modules/sortablejs/modular/sortable.core.esm.js
function _defineProperty(e14, r11, t8) {
  return (r11 = _toPropertyKey(r11)) in e14 ? Object.defineProperty(e14, r11, {
    value: t8,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e14[r11] = t8, e14;
}
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function(n9) {
    for (var e14 = 1; e14 < arguments.length; e14++) {
      var t8 = arguments[e14];
      for (var r11 in t8) ({}).hasOwnProperty.call(t8, r11) && (n9[r11] = t8[r11]);
    }
    return n9;
  }, _extends.apply(null, arguments);
}
function ownKeys(e14, r11) {
  var t8 = Object.keys(e14);
  if (Object.getOwnPropertySymbols) {
    var o10 = Object.getOwnPropertySymbols(e14);
    r11 && (o10 = o10.filter(function(r12) {
      return Object.getOwnPropertyDescriptor(e14, r12).enumerable;
    })), t8.push.apply(t8, o10);
  }
  return t8;
}
function _objectSpread2(e14) {
  for (var r11 = 1; r11 < arguments.length; r11++) {
    var t8 = null != arguments[r11] ? arguments[r11] : {};
    r11 % 2 ? ownKeys(Object(t8), true).forEach(function(r12) {
      _defineProperty(e14, r12, t8[r12]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e14, Object.getOwnPropertyDescriptors(t8)) : ownKeys(Object(t8)).forEach(function(r12) {
      Object.defineProperty(e14, r12, Object.getOwnPropertyDescriptor(t8, r12));
    });
  }
  return e14;
}
function _objectWithoutProperties(e14, t8) {
  if (null == e14) return {};
  var o10, r11, i10 = _objectWithoutPropertiesLoose(e14, t8);
  if (Object.getOwnPropertySymbols) {
    var n9 = Object.getOwnPropertySymbols(e14);
    for (r11 = 0; r11 < n9.length; r11++) o10 = n9[r11], -1 === t8.indexOf(o10) && {}.propertyIsEnumerable.call(e14, o10) && (i10[o10] = e14[o10]);
  }
  return i10;
}
function _objectWithoutPropertiesLoose(r11, e14) {
  if (null == r11) return {};
  var t8 = {};
  for (var n9 in r11) if ({}.hasOwnProperty.call(r11, n9)) {
    if (-1 !== e14.indexOf(n9)) continue;
    t8[n9] = r11[n9];
  }
  return t8;
}
function _toPrimitive(t8, r11) {
  if ("object" != typeof t8 || !t8) return t8;
  var e14 = t8[Symbol.toPrimitive];
  if (void 0 !== e14) {
    var i10 = e14.call(t8, r11 || "default");
    if ("object" != typeof i10) return i10;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r11 ? String : Number)(t8);
}
function _toPropertyKey(t8) {
  var i10 = _toPrimitive(t8, "string");
  return "symbol" == typeof i10 ? i10 : i10 + "";
}
function _typeof(o10) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o11) {
    return typeof o11;
  } : function(o11) {
    return o11 && "function" == typeof Symbol && o11.constructor === Symbol && o11 !== Symbol.prototype ? "symbol" : typeof o11;
  }, _typeof(o10);
}
function userAgent(pattern) {
  if (typeof window !== "undefined" && window.navigator) {
    return !!/* @__PURE__ */ navigator.userAgent.match(pattern);
  }
}
function on(el, event, fn5) {
  el.addEventListener(event, fn5, !IE11OrLess && captureMode);
}
function off(el, event, fn5) {
  el.removeEventListener(event, fn5, !IE11OrLess && captureMode);
}
function matches(el, selector) {
  if (!selector) return;
  selector[0] === ">" && (selector = selector.substring(1));
  if (el) {
    try {
      if (el.matches) {
        return el.matches(selector);
      } else if (el.msMatchesSelector) {
        return el.msMatchesSelector(selector);
      } else if (el.webkitMatchesSelector) {
        return el.webkitMatchesSelector(selector);
      }
    } catch (_2) {
      return false;
    }
  }
  return false;
}
function getParentOrHost(el) {
  return el.host && el !== document && el.host.nodeType && el.host !== el ? el.host : el.parentNode;
}
function closest(el, selector, ctx, includeCTX) {
  if (el) {
    ctx = ctx || document;
    do {
      if (selector != null && (selector[0] === ">" ? el.parentNode === ctx && matches(el, selector) : matches(el, selector)) || includeCTX && el === ctx) {
        return el;
      }
      if (el === ctx) break;
    } while (el = getParentOrHost(el));
  }
  return null;
}
function toggleClass(el, name, state) {
  if (el && name) {
    if (el.classList) {
      el.classList[state ? "add" : "remove"](name);
    } else {
      var className = (" " + el.className + " ").replace(R_SPACE, " ").replace(" " + name + " ", " ");
      el.className = (className + (state ? " " + name : "")).replace(R_SPACE, " ");
    }
  }
}
function css(el, prop, val) {
  var style = el && el.style;
  if (style) {
    if (val === void 0) {
      if (document.defaultView && document.defaultView.getComputedStyle) {
        val = document.defaultView.getComputedStyle(el, "");
      } else if (el.currentStyle) {
        val = el.currentStyle;
      }
      return prop === void 0 ? val : val[prop];
    } else {
      if (!(prop in style) && prop.indexOf("webkit") === -1) {
        prop = "-webkit-" + prop;
      }
      style[prop] = val + (typeof val === "string" ? "" : "px");
    }
  }
}
function matrix(el, selfOnly) {
  var appliedTransforms = "";
  if (typeof el === "string") {
    appliedTransforms = el;
  } else {
    do {
      var transform2 = css(el, "transform");
      if (transform2 && transform2 !== "none") {
        appliedTransforms = transform2 + " " + appliedTransforms;
      }
    } while (!selfOnly && (el = el.parentNode));
  }
  var matrixFn = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
  return matrixFn && new matrixFn(appliedTransforms);
}
function find(ctx, tagName, iterator) {
  if (ctx) {
    var list = ctx.getElementsByTagName(tagName), i10 = 0, n9 = list.length;
    if (iterator) {
      for (; i10 < n9; i10++) {
        iterator(list[i10], i10);
      }
    }
    return list;
  }
  return [];
}
function getWindowScrollingElement() {
  var scrollingElement = document.scrollingElement;
  if (scrollingElement) {
    return scrollingElement;
  } else {
    return document.documentElement;
  }
}
function getRect(el, relativeToContainingBlock, relativeToNonStaticParent, undoScale, container) {
  if (!el.getBoundingClientRect && el !== window) return;
  var elRect, top2, left, bottom, right, height, width;
  if (el !== window && el.parentNode && el !== getWindowScrollingElement()) {
    elRect = el.getBoundingClientRect();
    top2 = elRect.top;
    left = elRect.left;
    bottom = elRect.bottom;
    right = elRect.right;
    height = elRect.height;
    width = elRect.width;
  } else {
    top2 = 0;
    left = 0;
    bottom = window.innerHeight;
    right = window.innerWidth;
    height = window.innerHeight;
    width = window.innerWidth;
  }
  if ((relativeToContainingBlock || relativeToNonStaticParent) && el !== window) {
    container = container || el.parentNode;
    if (!IE11OrLess) {
      do {
        if (container && container.getBoundingClientRect && (css(container, "transform") !== "none" || relativeToNonStaticParent && css(container, "position") !== "static")) {
          var containerRect = container.getBoundingClientRect();
          top2 -= containerRect.top + parseInt(css(container, "border-top-width"));
          left -= containerRect.left + parseInt(css(container, "border-left-width"));
          bottom = top2 + elRect.height;
          right = left + elRect.width;
          break;
        }
      } while (container = container.parentNode);
    }
  }
  if (undoScale && el !== window) {
    var elMatrix = matrix(container || el), scaleX = elMatrix && elMatrix.a, scaleY = elMatrix && elMatrix.d;
    if (elMatrix) {
      top2 /= scaleY;
      left /= scaleX;
      width /= scaleX;
      height /= scaleY;
      bottom = top2 + height;
      right = left + width;
    }
  }
  return {
    top: top2,
    left,
    bottom,
    right,
    width,
    height
  };
}
function isScrolledPast(el, elSide, parentSide) {
  var parent2 = getParentAutoScrollElement(el, true), elSideVal = getRect(el)[elSide];
  while (parent2) {
    var parentSideVal = getRect(parent2)[parentSide], visible = void 0;
    if (parentSide === "top" || parentSide === "left") {
      visible = elSideVal >= parentSideVal;
    } else {
      visible = elSideVal <= parentSideVal;
    }
    if (!visible) return parent2;
    if (parent2 === getWindowScrollingElement()) break;
    parent2 = getParentAutoScrollElement(parent2, false);
  }
  return false;
}
function getChild(el, childNum, options, includeDragEl) {
  var currentChild = 0, i10 = 0, children = el.children;
  while (i10 < children.length) {
    if (children[i10].style.display !== "none" && children[i10] !== Sortable.ghost && (includeDragEl || children[i10] !== Sortable.dragged) && closest(children[i10], options.draggable, el, false)) {
      if (currentChild === childNum) {
        return children[i10];
      }
      currentChild++;
    }
    i10++;
  }
  return null;
}
function lastChild(el, selector) {
  var last = el.lastElementChild;
  while (last && (last === Sortable.ghost || css(last, "display") === "none" || selector && !matches(last, selector))) {
    last = last.previousElementSibling;
  }
  return last || null;
}
function index(el, selector) {
  var index2 = 0;
  if (!el || !el.parentNode) {
    return -1;
  }
  while (el = el.previousElementSibling) {
    if (el.nodeName.toUpperCase() !== "TEMPLATE" && el !== Sortable.clone && (!selector || matches(el, selector))) {
      index2++;
    }
  }
  return index2;
}
function getRelativeScrollOffset(el) {
  var offsetLeft = 0, offsetTop = 0, winScroller = getWindowScrollingElement();
  if (el) {
    do {
      var elMatrix = matrix(el), scaleX = elMatrix.a, scaleY = elMatrix.d;
      offsetLeft += el.scrollLeft * scaleX;
      offsetTop += el.scrollTop * scaleY;
    } while (el !== winScroller && (el = el.parentNode));
  }
  return [offsetLeft, offsetTop];
}
function indexOfObject(arr, obj) {
  for (var i10 in arr) {
    if (!arr.hasOwnProperty(i10)) continue;
    for (var key in obj) {
      if (obj.hasOwnProperty(key) && obj[key] === arr[i10][key]) return Number(i10);
    }
  }
  return -1;
}
function getParentAutoScrollElement(el, includeSelf) {
  if (!el || !el.getBoundingClientRect) return getWindowScrollingElement();
  var elem = el;
  var gotSelf = false;
  do {
    if (elem.clientWidth < elem.scrollWidth || elem.clientHeight < elem.scrollHeight) {
      var elemCSS = css(elem);
      if (elem.clientWidth < elem.scrollWidth && (elemCSS.overflowX == "auto" || elemCSS.overflowX == "scroll") || elem.clientHeight < elem.scrollHeight && (elemCSS.overflowY == "auto" || elemCSS.overflowY == "scroll")) {
        if (!elem.getBoundingClientRect || elem === document.body) return getWindowScrollingElement();
        if (gotSelf || includeSelf) return elem;
        gotSelf = true;
      }
    }
  } while (elem = elem.parentNode);
  return getWindowScrollingElement();
}
function extend(dst, src) {
  if (dst && src) {
    for (var key in src) {
      if (src.hasOwnProperty(key)) {
        dst[key] = src[key];
      }
    }
  }
  return dst;
}
function isRectEqual(rect1, rect2) {
  return Math.round(rect1.top) === Math.round(rect2.top) && Math.round(rect1.left) === Math.round(rect2.left) && Math.round(rect1.height) === Math.round(rect2.height) && Math.round(rect1.width) === Math.round(rect2.width);
}
function throttle(callback, ms) {
  return function() {
    if (!_throttleTimeout) {
      var args = arguments, _this = this;
      if (args.length === 1) {
        callback.call(_this, args[0]);
      } else {
        callback.apply(_this, args);
      }
      _throttleTimeout = setTimeout(function() {
        _throttleTimeout = void 0;
      }, ms);
    }
  };
}
function cancelThrottle() {
  clearTimeout(_throttleTimeout);
  _throttleTimeout = void 0;
}
function scrollBy(el, x3, y4) {
  el.scrollLeft += x3;
  el.scrollTop += y4;
}
function clone(el) {
  var Polymer = window.Polymer;
  var $2 = window.jQuery || window.Zepto;
  if (Polymer && Polymer.dom) {
    return Polymer.dom(el).cloneNode(true);
  } else if ($2) {
    return $2(el).clone(true)[0];
  } else {
    return el.cloneNode(true);
  }
}
function getChildContainingRectFromElement(container, options, ghostEl2) {
  var rect = {};
  Array.from(container.children).forEach(function(child) {
    var _rect$left, _rect$top, _rect$right, _rect$bottom;
    if (!closest(child, options.draggable, container, false) || child.animated || child === ghostEl2) return;
    var childRect = getRect(child);
    rect.left = Math.min((_rect$left = rect.left) !== null && _rect$left !== void 0 ? _rect$left : Infinity, childRect.left);
    rect.top = Math.min((_rect$top = rect.top) !== null && _rect$top !== void 0 ? _rect$top : Infinity, childRect.top);
    rect.right = Math.max((_rect$right = rect.right) !== null && _rect$right !== void 0 ? _rect$right : -Infinity, childRect.right);
    rect.bottom = Math.max((_rect$bottom = rect.bottom) !== null && _rect$bottom !== void 0 ? _rect$bottom : -Infinity, childRect.bottom);
  });
  rect.width = rect.right - rect.left;
  rect.height = rect.bottom - rect.top;
  rect.x = rect.left;
  rect.y = rect.top;
  return rect;
}
function AnimationStateManager() {
  var animationStates = [], animationCallbackId;
  return {
    captureAnimationState: function captureAnimationState() {
      animationStates = [];
      if (!this.options.animation) return;
      var children = [].slice.call(this.el.children);
      children.forEach(function(child) {
        if (css(child, "display") === "none" || child === Sortable.ghost) return;
        animationStates.push({
          target: child,
          rect: getRect(child)
        });
        var fromRect = _objectSpread2({}, animationStates[animationStates.length - 1].rect);
        if (child.thisAnimationDuration) {
          var childMatrix = matrix(child, true);
          if (childMatrix) {
            fromRect.top -= childMatrix.f;
            fromRect.left -= childMatrix.e;
          }
        }
        child.fromRect = fromRect;
      });
    },
    addAnimationState: function addAnimationState(state) {
      animationStates.push(state);
    },
    removeAnimationState: function removeAnimationState(target) {
      animationStates.splice(indexOfObject(animationStates, {
        target
      }), 1);
    },
    animateAll: function animateAll(callback) {
      var _this = this;
      if (!this.options.animation) {
        clearTimeout(animationCallbackId);
        if (typeof callback === "function") callback();
        return;
      }
      var animating = false, animationTime = 0;
      animationStates.forEach(function(state) {
        var time = 0, target = state.target, fromRect = target.fromRect, toRect = getRect(target), prevFromRect = target.prevFromRect, prevToRect = target.prevToRect, animatingRect = state.rect, targetMatrix = matrix(target, true);
        if (targetMatrix) {
          toRect.top -= targetMatrix.f;
          toRect.left -= targetMatrix.e;
        }
        target.toRect = toRect;
        if (target.thisAnimationDuration) {
          if (isRectEqual(prevFromRect, toRect) && !isRectEqual(fromRect, toRect) && // Make sure animatingRect is on line between toRect & fromRect
          (animatingRect.top - toRect.top) / (animatingRect.left - toRect.left) === (fromRect.top - toRect.top) / (fromRect.left - toRect.left)) {
            time = calculateRealTime(animatingRect, prevFromRect, prevToRect, _this.options);
          }
        }
        if (!isRectEqual(toRect, fromRect)) {
          target.prevFromRect = fromRect;
          target.prevToRect = toRect;
          if (!time) {
            time = _this.options.animation;
          }
          _this.animate(target, animatingRect, toRect, time);
        }
        if (time) {
          animating = true;
          animationTime = Math.max(animationTime, time);
          clearTimeout(target.animationResetTimer);
          target.animationResetTimer = setTimeout(function() {
            target.animationTime = 0;
            target.prevFromRect = null;
            target.fromRect = null;
            target.prevToRect = null;
            target.thisAnimationDuration = null;
          }, time);
          target.thisAnimationDuration = time;
        }
      });
      clearTimeout(animationCallbackId);
      if (!animating) {
        if (typeof callback === "function") callback();
      } else {
        animationCallbackId = setTimeout(function() {
          if (typeof callback === "function") callback();
        }, animationTime);
      }
      animationStates = [];
    },
    animate: function animate(target, currentRect, toRect, duration) {
      if (duration) {
        css(target, "transition", "");
        css(target, "transform", "");
        var elMatrix = matrix(this.el), scaleX = elMatrix && elMatrix.a, scaleY = elMatrix && elMatrix.d, translateX = (currentRect.left - toRect.left) / (scaleX || 1), translateY = (currentRect.top - toRect.top) / (scaleY || 1);
        target.animatingX = !!translateX;
        target.animatingY = !!translateY;
        css(target, "transform", "translate3d(" + translateX + "px," + translateY + "px,0)");
        this.forRepaintDummy = repaint(target);
        css(target, "transition", "transform " + duration + "ms" + (this.options.easing ? " " + this.options.easing : ""));
        css(target, "transform", "translate3d(0,0,0)");
        typeof target.animated === "number" && clearTimeout(target.animated);
        target.animated = setTimeout(function() {
          css(target, "transition", "");
          css(target, "transform", "");
          target.animated = false;
          target.animatingX = false;
          target.animatingY = false;
        }, duration);
      }
    }
  };
}
function repaint(target) {
  return target.offsetWidth;
}
function calculateRealTime(animatingRect, fromRect, toRect, options) {
  return Math.sqrt(Math.pow(fromRect.top - animatingRect.top, 2) + Math.pow(fromRect.left - animatingRect.left, 2)) / Math.sqrt(Math.pow(fromRect.top - toRect.top, 2) + Math.pow(fromRect.left - toRect.left, 2)) * options.animation;
}
function dispatchEvent(_ref) {
  var sortable = _ref.sortable, rootEl2 = _ref.rootEl, name = _ref.name, targetEl = _ref.targetEl, cloneEl2 = _ref.cloneEl, toEl = _ref.toEl, fromEl = _ref.fromEl, oldIndex2 = _ref.oldIndex, newIndex2 = _ref.newIndex, oldDraggableIndex2 = _ref.oldDraggableIndex, newDraggableIndex2 = _ref.newDraggableIndex, originalEvent = _ref.originalEvent, putSortable2 = _ref.putSortable, extraEventProperties = _ref.extraEventProperties;
  sortable = sortable || rootEl2 && rootEl2[expando];
  if (!sortable) return;
  var evt, options = sortable.options, onName = "on" + name.charAt(0).toUpperCase() + name.substr(1);
  if (window.CustomEvent && !IE11OrLess && !Edge) {
    evt = new CustomEvent(name, {
      bubbles: true,
      cancelable: true
    });
  } else {
    evt = document.createEvent("Event");
    evt.initEvent(name, true, true);
  }
  evt.to = toEl || rootEl2;
  evt.from = fromEl || rootEl2;
  evt.item = targetEl || rootEl2;
  evt.clone = cloneEl2;
  evt.oldIndex = oldIndex2;
  evt.newIndex = newIndex2;
  evt.oldDraggableIndex = oldDraggableIndex2;
  evt.newDraggableIndex = newDraggableIndex2;
  evt.originalEvent = originalEvent;
  evt.pullMode = putSortable2 ? putSortable2.lastPutMode : void 0;
  var allEventProperties = _objectSpread2(_objectSpread2({}, extraEventProperties), PluginManager.getEventProperties(name, sortable));
  for (var option2 in allEventProperties) {
    evt[option2] = allEventProperties[option2];
  }
  if (rootEl2) {
    rootEl2.dispatchEvent(evt);
  }
  if (options[onName]) {
    options[onName].call(sortable, evt);
  }
}
function _dispatchEvent(info) {
  dispatchEvent(_objectSpread2({
    putSortable,
    cloneEl,
    targetEl: dragEl,
    rootEl,
    oldIndex,
    oldDraggableIndex,
    newIndex,
    newDraggableIndex
  }, info));
}
function Sortable(el, options) {
  if (!(el && el.nodeType && el.nodeType === 1)) {
    throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(el));
  }
  this.el = el;
  this.options = options = _extends({}, options);
  el[expando] = this;
  var defaults2 = {
    group: null,
    sort: true,
    disabled: false,
    store: null,
    handle: null,
    draggable: /^[uo]l$/i.test(el.nodeName) ? ">li" : ">*",
    swapThreshold: 1,
    // percentage; 0 <= x <= 1
    invertSwap: false,
    // invert always
    invertedSwapThreshold: null,
    // will be set to same as swapThreshold if default
    removeCloneOnHide: true,
    direction: function direction() {
      return _detectDirection(el, this.options);
    },
    ghostClass: "sortable-ghost",
    chosenClass: "sortable-chosen",
    dragClass: "sortable-drag",
    ignore: "a, img",
    filter: null,
    preventOnFilter: true,
    animation: 0,
    easing: null,
    setData: function setData(dataTransfer, dragEl2) {
      dataTransfer.setData("Text", dragEl2.textContent);
    },
    dropBubble: false,
    dragoverBubble: false,
    dataIdAttr: "data-id",
    delay: 0,
    delayOnTouchOnly: false,
    touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
    forceFallback: false,
    fallbackClass: "sortable-fallback",
    fallbackOnBody: false,
    fallbackTolerance: 0,
    fallbackOffset: {
      x: 0,
      y: 0
    },
    // Disabled on Safari: #1571; Enabled on Safari IOS: #2244
    supportPointer: Sortable.supportPointer !== false && "PointerEvent" in window && (!Safari || IOS),
    emptyInsertThreshold: 5
  };
  PluginManager.initializePlugins(this, el, defaults2);
  for (var name in defaults2) {
    !(name in options) && (options[name] = defaults2[name]);
  }
  _prepareGroup(options);
  for (var fn5 in this) {
    if (fn5.charAt(0) === "_" && typeof this[fn5] === "function") {
      this[fn5] = this[fn5].bind(this);
    }
  }
  this.nativeDraggable = options.forceFallback ? false : supportDraggable;
  if (this.nativeDraggable) {
    this.options.touchStartThreshold = 1;
  }
  if (options.supportPointer) {
    on(el, "pointerdown", this._onTapStart);
  } else {
    on(el, "mousedown", this._onTapStart);
    on(el, "touchstart", this._onTapStart);
  }
  if (this.nativeDraggable) {
    on(el, "dragover", this);
    on(el, "dragenter", this);
  }
  sortables.push(this.el);
  options.store && options.store.get && this.sort(options.store.get(this) || []);
  _extends(this, AnimationStateManager());
}
function _globalDragOver(evt) {
  if (evt.dataTransfer) {
    evt.dataTransfer.dropEffect = "move";
  }
  evt.cancelable && evt.preventDefault();
}
function _onMove(fromEl, toEl, dragEl2, dragRect, targetEl, targetRect, originalEvent, willInsertAfter) {
  var evt, sortable = fromEl[expando], onMoveFn = sortable.options.onMove, retVal;
  if (window.CustomEvent && !IE11OrLess && !Edge) {
    evt = new CustomEvent("move", {
      bubbles: true,
      cancelable: true
    });
  } else {
    evt = document.createEvent("Event");
    evt.initEvent("move", true, true);
  }
  evt.to = toEl;
  evt.from = fromEl;
  evt.dragged = dragEl2;
  evt.draggedRect = dragRect;
  evt.related = targetEl || toEl;
  evt.relatedRect = targetRect || getRect(toEl);
  evt.willInsertAfter = willInsertAfter;
  evt.originalEvent = originalEvent;
  fromEl.dispatchEvent(evt);
  if (onMoveFn) {
    retVal = onMoveFn.call(sortable, evt, originalEvent);
  }
  return retVal;
}
function _disableDraggable(el) {
  el.draggable = false;
}
function _unsilent() {
  _silent = false;
}
function _isRtl(el, vertical) {
  return !vertical && css(el, "direction") === "rtl";
}
function _mirrorX(rect) {
  return {
    left: -rect.right,
    right: -rect.left,
    top: rect.top,
    bottom: rect.bottom,
    width: rect.width,
    height: rect.height
  };
}
function _ghostIsFirst(evt, vertical, sortable) {
  var firstElRect = getRect(getChild(sortable.el, 0, sortable.options, true));
  var childContainingRect = getChildContainingRectFromElement(sortable.el, sortable.options, ghostEl);
  if (_isRtl(sortable.el, vertical)) {
    evt = { clientX: -evt.clientX, clientY: evt.clientY };
    firstElRect = _mirrorX(firstElRect);
    childContainingRect = _mirrorX(childContainingRect);
  }
  var spacer = 10;
  return vertical ? evt.clientX < childContainingRect.left - spacer || evt.clientY < firstElRect.top && evt.clientX < firstElRect.right : evt.clientY < childContainingRect.top - spacer || evt.clientY < firstElRect.bottom && evt.clientX < firstElRect.left;
}
function _ghostIsLast(evt, vertical, sortable) {
  var lastElRect = getRect(lastChild(sortable.el, sortable.options.draggable));
  var childContainingRect = getChildContainingRectFromElement(sortable.el, sortable.options, ghostEl);
  if (_isRtl(sortable.el, vertical)) {
    evt = { clientX: -evt.clientX, clientY: evt.clientY };
    lastElRect = _mirrorX(lastElRect);
    childContainingRect = _mirrorX(childContainingRect);
  }
  var spacer = 10;
  return vertical ? evt.clientX > childContainingRect.right + spacer || evt.clientY > lastElRect.bottom && evt.clientX > lastElRect.left : evt.clientY > childContainingRect.bottom + spacer || evt.clientX > lastElRect.right && evt.clientY > lastElRect.top;
}
function _getSwapDirection(evt, target, targetRect, vertical, swapThreshold, invertedSwapThreshold, invertSwap, isLastTarget, rtl) {
  if (rtl) {
    evt = { clientX: -evt.clientX, clientY: evt.clientY };
    targetRect = _mirrorX(targetRect);
  }
  var mouseOnAxis = vertical ? evt.clientY : evt.clientX, targetLength = vertical ? targetRect.height : targetRect.width, targetS1 = vertical ? targetRect.top : targetRect.left, targetS2 = vertical ? targetRect.bottom : targetRect.right, invert = false;
  if (!invertSwap) {
    if (isLastTarget && targetMoveDistance < targetLength * swapThreshold) {
      if (!pastFirstInvertThresh && (lastDirection === 1 ? mouseOnAxis > targetS1 + targetLength * invertedSwapThreshold / 2 : mouseOnAxis < targetS2 - targetLength * invertedSwapThreshold / 2)) {
        pastFirstInvertThresh = true;
      }
      if (!pastFirstInvertThresh) {
        if (lastDirection === 1 ? mouseOnAxis < targetS1 + targetMoveDistance : mouseOnAxis > targetS2 - targetMoveDistance) {
          return -lastDirection;
        }
      } else {
        invert = true;
      }
    } else {
      if (mouseOnAxis > targetS1 + targetLength * (1 - swapThreshold) / 2 && mouseOnAxis < targetS2 - targetLength * (1 - swapThreshold) / 2) {
        return _getInsertDirection(target);
      }
    }
  }
  invert = invert || invertSwap;
  if (invert) {
    if (mouseOnAxis < targetS1 + targetLength * invertedSwapThreshold / 2 || mouseOnAxis > targetS2 - targetLength * invertedSwapThreshold / 2) {
      return mouseOnAxis > targetS1 + targetLength / 2 ? 1 : -1;
    }
  }
  return 0;
}
function _getInsertDirection(target) {
  if (index(dragEl) < index(target)) {
    return 1;
  } else {
    return -1;
  }
}
function _generateId(el) {
  var str = el.tagName + el.className + el.src + el.href + el.textContent, i10 = str.length, sum = 0;
  while (i10--) {
    sum += str.charCodeAt(i10);
  }
  return sum.toString(36);
}
function _saveInputCheckedState(root) {
  savedInputChecked.length = 0;
  var inputs = root.getElementsByTagName("input");
  var idx = inputs.length;
  while (idx--) {
    var el = inputs[idx];
    el.checked && savedInputChecked.push(el);
  }
}
function _nextTick(fn5) {
  return setTimeout(fn5, 0);
}
function _cancelNextTick(id) {
  return clearTimeout(id);
}
function AutoScrollPlugin() {
  function AutoScroll() {
    this.defaults = {
      scroll: true,
      forceAutoScrollFallback: false,
      scrollSensitivity: 30,
      scrollSpeed: 10,
      bubbleScroll: true
    };
    for (var fn5 in this) {
      if (fn5.charAt(0) === "_" && typeof this[fn5] === "function") {
        this[fn5] = this[fn5].bind(this);
      }
    }
  }
  AutoScroll.prototype = {
    dragStarted: function dragStarted(_ref) {
      var originalEvent = _ref.originalEvent;
      if (this.sortable.nativeDraggable) {
        on(document, "dragover", this._handleAutoScroll);
      } else {
        if (this.options.supportPointer) {
          on(document, "pointermove", this._handleFallbackAutoScroll);
        } else if (originalEvent.touches) {
          on(document, "touchmove", this._handleFallbackAutoScroll);
        } else {
          on(document, "mousemove", this._handleFallbackAutoScroll);
        }
      }
    },
    dragOverCompleted: function dragOverCompleted(_ref2) {
      var originalEvent = _ref2.originalEvent;
      if (!this.options.dragOverBubble && !originalEvent.rootEl) {
        this._handleAutoScroll(originalEvent);
      }
    },
    drop: function drop3() {
      if (this.sortable.nativeDraggable) {
        off(document, "dragover", this._handleAutoScroll);
      } else {
        off(document, "pointermove", this._handleFallbackAutoScroll);
        off(document, "touchmove", this._handleFallbackAutoScroll);
        off(document, "mousemove", this._handleFallbackAutoScroll);
      }
      clearPointerElemChangedInterval();
      clearAutoScrolls();
      cancelThrottle();
    },
    nulling: function nulling() {
      touchEvt$1 = scrollRootEl = scrollEl = scrolling = pointerElemChangedInterval = lastAutoScrollX = lastAutoScrollY = null;
      autoScrolls.length = 0;
    },
    _handleFallbackAutoScroll: function _handleFallbackAutoScroll(evt) {
      this._handleAutoScroll(evt, true);
    },
    _handleAutoScroll: function _handleAutoScroll(evt, fallback) {
      var _this = this;
      var x3 = (evt.touches ? evt.touches[0] : evt).clientX, y4 = (evt.touches ? evt.touches[0] : evt).clientY, elem = document.elementFromPoint(x3, y4);
      touchEvt$1 = evt;
      if (fallback || this.options.forceAutoScrollFallback || Edge || IE11OrLess || Safari) {
        autoScroll(evt, this.options, elem, fallback);
        var ogElemScroller = getParentAutoScrollElement(elem, true);
        if (scrolling && (!pointerElemChangedInterval || x3 !== lastAutoScrollX || y4 !== lastAutoScrollY)) {
          pointerElemChangedInterval && clearPointerElemChangedInterval();
          pointerElemChangedInterval = setInterval(function() {
            var newElem = getParentAutoScrollElement(document.elementFromPoint(x3, y4), true);
            if (newElem !== ogElemScroller) {
              ogElemScroller = newElem;
              clearAutoScrolls();
            }
            autoScroll(evt, _this.options, newElem, fallback);
          }, 10);
          lastAutoScrollX = x3;
          lastAutoScrollY = y4;
        }
      } else {
        if (!this.options.bubbleScroll || getParentAutoScrollElement(elem, true) === getWindowScrollingElement()) {
          clearAutoScrolls();
          return;
        }
        autoScroll(evt, this.options, getParentAutoScrollElement(elem, false), false);
      }
    }
  };
  return _extends(AutoScroll, {
    pluginName: "scroll",
    initializeByDefault: true
  });
}
function clearAutoScrolls() {
  autoScrolls.forEach(function(autoScroll2) {
    clearInterval(autoScroll2.pid);
  });
  autoScrolls = [];
}
function clearPointerElemChangedInterval() {
  clearInterval(pointerElemChangedInterval);
}
function Revert() {
}
function Remove() {
}
var version, IE11OrLess, Edge, FireFox, Safari, IOS, ChromeForAndroid, captureMode, R_SPACE, _throttleTimeout, expando, plugins, defaults, PluginManager, _excluded, pluginEvent2, dragEl, parentEl, ghostEl, rootEl, nextEl, lastDownEl, cloneEl, cloneHidden, oldIndex, newIndex, oldDraggableIndex, newDraggableIndex, activeGroup, putSortable, awaitingDragStarted, ignoreNextClick, sortables, tapEvt, touchEvt, lastDx, lastDy, tapDistanceLeft, tapDistanceTop, moved, lastTarget, lastDirection, pastFirstInvertThresh, isCircumstantialInvert, targetMoveDistance, ghostRelativeParent, ghostRelativeParentInitialScroll, _silent, savedInputChecked, documentExists, PositionGhostAbsolutely, CSSFloatProperty, supportDraggable, supportCssPointerEvents, _detectDirection, _dragElInRowColumn, _detectNearestEmptySortable, _prepareGroup, _hideGhostForTarget, _unhideGhostForTarget, nearestEmptyInsertDetectEvent, _checkOutsideTargetEl, autoScrolls, scrollEl, scrollRootEl, scrolling, lastAutoScrollX, lastAutoScrollY, touchEvt$1, pointerElemChangedInterval, autoScroll, drop, OnSpill, sortable_core_esm_default;
var init_sortable_core_esm = __esm({
  "../frontend/node_modules/.pnpm/sortablejs@1.15.7_patch_has_5a95da8a1e50240d3b3f89f2dddc1326/node_modules/sortablejs/modular/sortable.core.esm.js"() {
    version = "1.15.7";
    IE11OrLess = userAgent(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i);
    Edge = userAgent(/Edge/i);
    FireFox = userAgent(/firefox/i);
    Safari = userAgent(/safari/i) && !userAgent(/chrome/i) && !userAgent(/android/i);
    IOS = userAgent(/iP(ad|od|hone)/i);
    ChromeForAndroid = userAgent(/chrome/i) && userAgent(/android/i);
    captureMode = {
      capture: false,
      passive: false
    };
    R_SPACE = /\s+/g;
    expando = "Sortable" + (/* @__PURE__ */ new Date()).getTime();
    plugins = [];
    defaults = {
      initializeByDefault: true
    };
    PluginManager = {
      mount: function mount(plugin) {
        for (var option2 in defaults) {
          if (defaults.hasOwnProperty(option2) && !(option2 in plugin)) {
            plugin[option2] = defaults[option2];
          }
        }
        plugins.forEach(function(p7) {
          if (p7.pluginName === plugin.pluginName) {
            throw "Sortable: Cannot mount plugin ".concat(plugin.pluginName, " more than once");
          }
        });
        plugins.push(plugin);
      },
      pluginEvent: function pluginEvent(eventName, sortable, evt) {
        var _this = this;
        this.eventCanceled = false;
        evt.cancel = function() {
          _this.eventCanceled = true;
        };
        var eventNameGlobal = eventName + "Global";
        plugins.forEach(function(plugin) {
          if (!sortable[plugin.pluginName]) return;
          if (sortable[plugin.pluginName][eventNameGlobal]) {
            sortable[plugin.pluginName][eventNameGlobal](_objectSpread2({
              sortable
            }, evt));
          }
          if (sortable.options[plugin.pluginName] && sortable[plugin.pluginName][eventName]) {
            sortable[plugin.pluginName][eventName](_objectSpread2({
              sortable
            }, evt));
          }
        });
      },
      initializePlugins: function initializePlugins(sortable, el, defaults2, options) {
        plugins.forEach(function(plugin) {
          var pluginName = plugin.pluginName;
          if (!sortable.options[pluginName] && !plugin.initializeByDefault) return;
          var initialized = new plugin(sortable, el, sortable.options);
          initialized.sortable = sortable;
          initialized.options = sortable.options;
          sortable[pluginName] = initialized;
          _extends(defaults2, initialized.defaults);
        });
        for (var option2 in sortable.options) {
          if (!sortable.options.hasOwnProperty(option2)) continue;
          var modified = this.modifyOption(sortable, option2, sortable.options[option2]);
          if (typeof modified !== "undefined") {
            sortable.options[option2] = modified;
          }
        }
      },
      getEventProperties: function getEventProperties(name, sortable) {
        var eventProperties = {};
        plugins.forEach(function(plugin) {
          if (typeof plugin.eventProperties !== "function") return;
          _extends(eventProperties, plugin.eventProperties.call(sortable[plugin.pluginName], name));
        });
        return eventProperties;
      },
      modifyOption: function modifyOption(sortable, name, value) {
        var modifiedValue;
        plugins.forEach(function(plugin) {
          if (!sortable[plugin.pluginName]) return;
          if (plugin.optionListeners && typeof plugin.optionListeners[name] === "function") {
            modifiedValue = plugin.optionListeners[name].call(sortable[plugin.pluginName], value);
          }
        });
        return modifiedValue;
      }
    };
    _excluded = ["evt"];
    pluginEvent2 = function pluginEvent3(eventName, sortable) {
      var _ref = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, originalEvent = _ref.evt, data = _objectWithoutProperties(_ref, _excluded);
      PluginManager.pluginEvent.bind(Sortable)(eventName, sortable, _objectSpread2({
        dragEl,
        parentEl,
        ghostEl,
        rootEl,
        nextEl,
        lastDownEl,
        cloneEl,
        cloneHidden,
        dragStarted: moved,
        putSortable,
        activeSortable: Sortable.active,
        originalEvent,
        oldIndex,
        oldDraggableIndex,
        newIndex,
        newDraggableIndex,
        hideGhostForTarget: _hideGhostForTarget,
        unhideGhostForTarget: _unhideGhostForTarget,
        cloneNowHidden: function cloneNowHidden() {
          cloneHidden = true;
        },
        cloneNowShown: function cloneNowShown() {
          cloneHidden = false;
        },
        dispatchSortableEvent: function dispatchSortableEvent(name) {
          _dispatchEvent({
            sortable,
            name,
            originalEvent
          });
        }
      }, data));
    };
    awaitingDragStarted = false;
    ignoreNextClick = false;
    sortables = [];
    pastFirstInvertThresh = false;
    isCircumstantialInvert = false;
    ghostRelativeParentInitialScroll = [];
    _silent = false;
    savedInputChecked = [];
    documentExists = typeof document !== "undefined";
    PositionGhostAbsolutely = IOS;
    CSSFloatProperty = Edge || IE11OrLess ? "cssFloat" : "float";
    supportDraggable = documentExists && !ChromeForAndroid && !IOS && "draggable" in document.createElement("div");
    supportCssPointerEvents = (function() {
      if (!documentExists) return;
      if (IE11OrLess) {
        return false;
      }
      var el = document.createElement("x");
      el.style.cssText = "pointer-events:auto";
      return el.style.pointerEvents === "auto";
    })();
    _detectDirection = function _detectDirection2(el, options) {
      var elCSS = css(el), elWidth = parseInt(elCSS.width) - parseInt(elCSS.paddingLeft) - parseInt(elCSS.paddingRight) - parseInt(elCSS.borderLeftWidth) - parseInt(elCSS.borderRightWidth), child1 = getChild(el, 0, options), child2 = getChild(el, 1, options), firstChildCSS = child1 && css(child1), secondChildCSS = child2 && css(child2), firstChildWidth = firstChildCSS && parseInt(firstChildCSS.marginLeft) + parseInt(firstChildCSS.marginRight) + getRect(child1).width, secondChildWidth = secondChildCSS && parseInt(secondChildCSS.marginLeft) + parseInt(secondChildCSS.marginRight) + getRect(child2).width;
      if (elCSS.display === "flex") {
        return elCSS.flexDirection === "column" || elCSS.flexDirection === "column-reverse" ? "vertical" : "horizontal";
      }
      if (elCSS.display === "grid") {
        return elCSS.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
      }
      if (child1 && firstChildCSS["float"] && firstChildCSS["float"] !== "none") {
        var touchingSideChild2 = firstChildCSS["float"] === "left" ? "left" : "right";
        return child2 && (secondChildCSS.clear === "both" || secondChildCSS.clear === touchingSideChild2) ? "vertical" : "horizontal";
      }
      return child1 && (firstChildCSS.display === "block" || firstChildCSS.display === "flex" || firstChildCSS.display === "table" || firstChildCSS.display === "grid" || firstChildWidth >= elWidth && elCSS[CSSFloatProperty] === "none" || child2 && elCSS[CSSFloatProperty] === "none" && firstChildWidth + secondChildWidth > elWidth) ? "vertical" : "horizontal";
    };
    _dragElInRowColumn = function _dragElInRowColumn2(dragRect, targetRect, vertical) {
      var dragElS1Opp = vertical ? dragRect.left : dragRect.top, dragElS2Opp = vertical ? dragRect.right : dragRect.bottom, dragElOppLength = vertical ? dragRect.width : dragRect.height, targetS1Opp = vertical ? targetRect.left : targetRect.top, targetS2Opp = vertical ? targetRect.right : targetRect.bottom, targetOppLength = vertical ? targetRect.width : targetRect.height;
      return dragElS1Opp === targetS1Opp || dragElS2Opp === targetS2Opp || dragElS1Opp + dragElOppLength / 2 === targetS1Opp + targetOppLength / 2;
    };
    _detectNearestEmptySortable = function _detectNearestEmptySortable2(x3, y4) {
      var ret;
      sortables.some(function(sortable) {
        var threshold = sortable[expando].options.emptyInsertThreshold;
        if (!threshold || lastChild(sortable)) return;
        var rect = getRect(sortable), insideHorizontally = x3 >= rect.left - threshold && x3 <= rect.right + threshold, insideVertically = y4 >= rect.top - threshold && y4 <= rect.bottom + threshold;
        if (insideHorizontally && insideVertically) {
          return ret = sortable;
        }
      });
      return ret;
    };
    _prepareGroup = function _prepareGroup2(options) {
      function toFn(value, pull) {
        return function(to, from, dragEl2, evt) {
          var sameGroup = to.options.group.name && from.options.group.name && to.options.group.name === from.options.group.name;
          if (value == null && (pull || sameGroup)) {
            return true;
          } else if (value == null || value === false) {
            return false;
          } else if (pull && value === "clone") {
            return value;
          } else if (typeof value === "function") {
            return toFn(value(to, from, dragEl2, evt), pull)(to, from, dragEl2, evt);
          } else {
            var otherGroup = (pull ? to : from).options.group.name;
            return value === true || typeof value === "string" && value === otherGroup || value.join && value.indexOf(otherGroup) > -1;
          }
        };
      }
      var group = {};
      var originalGroup = options.group;
      if (!originalGroup || _typeof(originalGroup) != "object") {
        originalGroup = {
          name: originalGroup
        };
      }
      group.name = originalGroup.name;
      group.checkPull = toFn(originalGroup.pull, true);
      group.checkPut = toFn(originalGroup.put);
      group.revertClone = originalGroup.revertClone;
      options.group = group;
    };
    _hideGhostForTarget = function _hideGhostForTarget2() {
      if (!supportCssPointerEvents && ghostEl) {
        css(ghostEl, "display", "none");
      }
    };
    _unhideGhostForTarget = function _unhideGhostForTarget2() {
      if (!supportCssPointerEvents && ghostEl) {
        css(ghostEl, "display", "");
      }
    };
    if (documentExists && !ChromeForAndroid) {
      document.addEventListener("click", function(evt) {
        if (ignoreNextClick) {
          evt.preventDefault();
          evt.stopPropagation && evt.stopPropagation();
          evt.stopImmediatePropagation && evt.stopImmediatePropagation();
          ignoreNextClick = false;
          return false;
        }
      }, true);
    }
    nearestEmptyInsertDetectEvent = function nearestEmptyInsertDetectEvent2(evt) {
      if (dragEl) {
        evt = evt.touches ? evt.touches[0] : evt;
        var nearest = _detectNearestEmptySortable(evt.clientX, evt.clientY);
        if (nearest) {
          var event = {};
          for (var i10 in evt) {
            if (evt.hasOwnProperty(i10)) {
              event[i10] = evt[i10];
            }
          }
          event.target = event.rootEl = nearest;
          event.preventDefault = void 0;
          event.stopPropagation = void 0;
          nearest[expando]._onDragOver(event);
        }
      }
    };
    _checkOutsideTargetEl = function _checkOutsideTargetEl2(evt) {
      if (dragEl) {
        dragEl.parentNode[expando]._isOutsideThisEl(evt.target);
      }
    };
    Sortable.prototype = /** @lends Sortable.prototype */
    {
      constructor: Sortable,
      _isOutsideThisEl: function _isOutsideThisEl(target) {
        if (!this.el.contains(target) && target !== this.el) {
          lastTarget = null;
        }
      },
      _getDirection: function _getDirection(evt, target) {
        return typeof this.options.direction === "function" ? this.options.direction.call(this, evt, target, dragEl) : this.options.direction;
      },
      _onTapStart: function _onTapStart(evt) {
        if (!evt.cancelable) return;
        var _this = this, el = this.el, options = this.options, preventOnFilter = options.preventOnFilter, type2 = evt.type, touch = evt.touches && evt.touches[0] || evt.pointerType && evt.pointerType === "touch" && evt, target = (touch || evt).target, originalTarget = evt.target.shadowRoot && (evt.path && evt.path[0] || evt.composedPath && evt.composedPath()[0]) || target, filter = options.filter;
        _saveInputCheckedState(el);
        if (dragEl) {
          return;
        }
        if (/mousedown|pointerdown/.test(type2) && evt.button !== 0 || options.disabled) {
          return;
        }
        if (originalTarget.isContentEditable) {
          return;
        }
        if (!this.nativeDraggable && Safari && target && target.tagName.toUpperCase() === "SELECT") {
          return;
        }
        target = closest(target, options.draggable, el, false);
        if (target && target.animated) {
          return;
        }
        if (lastDownEl === target) {
          return;
        }
        oldIndex = index(target);
        oldDraggableIndex = index(target, options.draggable);
        if (typeof filter === "function") {
          if (filter.call(this, evt, target, this)) {
            _dispatchEvent({
              sortable: _this,
              rootEl: originalTarget,
              name: "filter",
              targetEl: target,
              toEl: el,
              fromEl: el
            });
            pluginEvent2("filter", _this, {
              evt
            });
            preventOnFilter && evt.preventDefault();
            return;
          }
        } else if (filter) {
          filter = filter.split(",").some(function(criteria) {
            criteria = closest(originalTarget, criteria.trim(), el, false);
            if (criteria) {
              _dispatchEvent({
                sortable: _this,
                rootEl: criteria,
                name: "filter",
                targetEl: target,
                fromEl: el,
                toEl: el
              });
              pluginEvent2("filter", _this, {
                evt
              });
              return true;
            }
          });
          if (filter) {
            preventOnFilter && evt.preventDefault();
            return;
          }
        }
        if (options.handle && !closest(originalTarget, options.handle, el, false)) {
          return;
        }
        this._prepareDragStart(evt, touch, target);
      },
      _prepareDragStart: function _prepareDragStart(evt, touch, target) {
        var _this = this, el = _this.el, options = _this.options, ownerDocument = el.ownerDocument, dragStartFn;
        if (target && !dragEl && target.parentNode === el) {
          var dragRect = getRect(target);
          rootEl = el;
          dragEl = target;
          parentEl = dragEl.parentNode;
          nextEl = dragEl.nextSibling;
          lastDownEl = target;
          activeGroup = options.group;
          Sortable.dragged = dragEl;
          tapEvt = {
            target: dragEl,
            clientX: (touch || evt).clientX,
            clientY: (touch || evt).clientY
          };
          tapDistanceLeft = tapEvt.clientX - dragRect.left;
          tapDistanceTop = tapEvt.clientY - dragRect.top;
          this._lastX = (touch || evt).clientX;
          this._lastY = (touch || evt).clientY;
          dragEl.style["will-change"] = "all";
          dragStartFn = function dragStartFn2() {
            pluginEvent2("delayEnded", _this, {
              evt
            });
            if (Sortable.eventCanceled) {
              _this._onDrop();
              return;
            }
            _this._disableDelayedDragEvents();
            if (!FireFox && _this.nativeDraggable) {
              dragEl.draggable = true;
            }
            _this._triggerDragStart(evt, touch);
            _dispatchEvent({
              sortable: _this,
              name: "choose",
              originalEvent: evt
            });
            toggleClass(dragEl, options.chosenClass, true);
          };
          options.ignore.split(",").forEach(function(criteria) {
            find(dragEl, criteria.trim(), _disableDraggable);
          });
          on(ownerDocument, "dragover", nearestEmptyInsertDetectEvent);
          on(ownerDocument, "mousemove", nearestEmptyInsertDetectEvent);
          on(ownerDocument, "touchmove", nearestEmptyInsertDetectEvent);
          if (options.supportPointer) {
            on(ownerDocument, "pointerup", _this._onDrop);
            !this.nativeDraggable && on(ownerDocument, "pointercancel", _this._onDrop);
          } else {
            on(ownerDocument, "mouseup", _this._onDrop);
            on(ownerDocument, "touchend", _this._onDrop);
            on(ownerDocument, "touchcancel", _this._onDrop);
          }
          if (FireFox && this.nativeDraggable) {
            this.options.touchStartThreshold = 4;
            dragEl.draggable = true;
          }
          pluginEvent2("delayStart", this, {
            evt
          });
          if (options.delay && (!options.delayOnTouchOnly || touch) && (!this.nativeDraggable || !(Edge || IE11OrLess))) {
            if (Sortable.eventCanceled) {
              this._onDrop();
              return;
            }
            if (options.supportPointer) {
              on(ownerDocument, "pointerup", _this._disableDelayedDrag);
              on(ownerDocument, "pointercancel", _this._disableDelayedDrag);
            } else {
              on(ownerDocument, "mouseup", _this._disableDelayedDrag);
              on(ownerDocument, "touchend", _this._disableDelayedDrag);
              on(ownerDocument, "touchcancel", _this._disableDelayedDrag);
            }
            on(ownerDocument, "mousemove", _this._delayedDragTouchMoveHandler);
            on(ownerDocument, "touchmove", _this._delayedDragTouchMoveHandler);
            options.supportPointer && on(ownerDocument, "pointermove", _this._delayedDragTouchMoveHandler);
            _this._dragStartTimer = setTimeout(dragStartFn, options.delay);
          } else {
            dragStartFn();
          }
        }
      },
      _delayedDragTouchMoveHandler: function _delayedDragTouchMoveHandler(e14) {
        var touch = e14.touches ? e14.touches[0] : e14;
        if (Math.max(Math.abs(touch.clientX - this._lastX), Math.abs(touch.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1))) {
          this._disableDelayedDrag();
        }
      },
      _disableDelayedDrag: function _disableDelayedDrag() {
        dragEl && _disableDraggable(dragEl);
        clearTimeout(this._dragStartTimer);
        this._disableDelayedDragEvents();
      },
      _disableDelayedDragEvents: function _disableDelayedDragEvents() {
        var ownerDocument = this.el.ownerDocument;
        off(ownerDocument, "mouseup", this._disableDelayedDrag);
        off(ownerDocument, "touchend", this._disableDelayedDrag);
        off(ownerDocument, "touchcancel", this._disableDelayedDrag);
        off(ownerDocument, "pointerup", this._disableDelayedDrag);
        off(ownerDocument, "pointercancel", this._disableDelayedDrag);
        off(ownerDocument, "mousemove", this._delayedDragTouchMoveHandler);
        off(ownerDocument, "touchmove", this._delayedDragTouchMoveHandler);
        off(ownerDocument, "pointermove", this._delayedDragTouchMoveHandler);
      },
      _triggerDragStart: function _triggerDragStart(evt, touch) {
        touch = touch || evt.pointerType == "touch" && evt;
        if (!this.nativeDraggable || touch) {
          if (this.options.supportPointer) {
            on(document, "pointermove", this._onTouchMove);
          } else if (touch) {
            on(document, "touchmove", this._onTouchMove);
          } else {
            on(document, "mousemove", this._onTouchMove);
          }
        } else {
          on(dragEl, "dragend", this);
          on(rootEl, "dragstart", this._onDragStart);
        }
        try {
          if (document.selection) {
            _nextTick(function() {
              document.selection.empty();
            });
          } else {
            window.getSelection().removeAllRanges();
          }
        } catch (err) {
        }
      },
      _dragStarted: function _dragStarted(fallback, evt) {
        awaitingDragStarted = false;
        if (rootEl && dragEl) {
          pluginEvent2("dragStarted", this, {
            evt
          });
          if (this.nativeDraggable) {
            on(document, "dragover", _checkOutsideTargetEl);
          }
          var options = this.options;
          !fallback && toggleClass(dragEl, options.dragClass, false);
          toggleClass(dragEl, options.ghostClass, true);
          Sortable.active = this;
          fallback && this._appendGhost();
          _dispatchEvent({
            sortable: this,
            name: "start",
            originalEvent: evt
          });
        } else {
          this._nulling();
        }
      },
      _emulateDragOver: function _emulateDragOver() {
        if (touchEvt) {
          this._lastX = touchEvt.clientX;
          this._lastY = touchEvt.clientY;
          _hideGhostForTarget();
          var target = document.elementFromPoint(touchEvt.clientX, touchEvt.clientY);
          var parent2 = target;
          while (target && target.shadowRoot) {
            target = target.shadowRoot.elementFromPoint(touchEvt.clientX, touchEvt.clientY);
            if (target === parent2) break;
            parent2 = target;
          }
          dragEl.parentNode[expando]._isOutsideThisEl(target);
          if (parent2) {
            do {
              if (parent2[expando]) {
                var inserted = void 0;
                inserted = parent2[expando]._onDragOver({
                  clientX: touchEvt.clientX,
                  clientY: touchEvt.clientY,
                  target,
                  rootEl: parent2
                });
                if (inserted && !this.options.dragoverBubble) {
                  break;
                }
              }
              target = parent2;
            } while (parent2 = getParentOrHost(parent2));
          }
          _unhideGhostForTarget();
        }
      },
      _onTouchMove: function _onTouchMove(evt) {
        if (tapEvt) {
          var options = this.options, fallbackTolerance = options.fallbackTolerance, fallbackOffset = options.fallbackOffset, touch = evt.touches ? evt.touches[0] : evt, ghostMatrix = ghostEl && matrix(ghostEl, true), scaleX = ghostEl && ghostMatrix && ghostMatrix.a, scaleY = ghostEl && ghostMatrix && ghostMatrix.d, relativeScrollOffset = PositionGhostAbsolutely && ghostRelativeParent && getRelativeScrollOffset(ghostRelativeParent), dx = (touch.clientX - tapEvt.clientX + fallbackOffset.x) / (scaleX || 1) + (relativeScrollOffset ? relativeScrollOffset[0] - ghostRelativeParentInitialScroll[0] : 0) / (scaleX || 1), dy = (touch.clientY - tapEvt.clientY + fallbackOffset.y) / (scaleY || 1) + (relativeScrollOffset ? relativeScrollOffset[1] - ghostRelativeParentInitialScroll[1] : 0) / (scaleY || 1);
          if (!Sortable.active && !awaitingDragStarted) {
            if (fallbackTolerance && Math.max(Math.abs(touch.clientX - this._lastX), Math.abs(touch.clientY - this._lastY)) < fallbackTolerance) {
              return;
            }
            this._onDragStart(evt, true);
          }
          if (ghostEl) {
            if (ghostMatrix) {
              ghostMatrix.e += dx - (lastDx || 0);
              ghostMatrix.f += dy - (lastDy || 0);
            } else {
              ghostMatrix = {
                a: 1,
                b: 0,
                c: 0,
                d: 1,
                e: dx,
                f: dy
              };
            }
            var cssMatrix = "matrix(".concat(ghostMatrix.a, ",").concat(ghostMatrix.b, ",").concat(ghostMatrix.c, ",").concat(ghostMatrix.d, ",").concat(ghostMatrix.e, ",").concat(ghostMatrix.f, ")");
            css(ghostEl, "webkitTransform", cssMatrix);
            css(ghostEl, "mozTransform", cssMatrix);
            css(ghostEl, "msTransform", cssMatrix);
            css(ghostEl, "transform", cssMatrix);
            lastDx = dx;
            lastDy = dy;
            touchEvt = touch;
          }
          evt.cancelable && evt.preventDefault();
        }
      },
      _appendGhost: function _appendGhost() {
        if (!ghostEl) {
          var container = this.options.fallbackOnBody ? document.body : rootEl, rect = getRect(dragEl, true, PositionGhostAbsolutely, true, container), options = this.options;
          if (PositionGhostAbsolutely) {
            ghostRelativeParent = container;
            while (css(ghostRelativeParent, "position") === "static" && css(ghostRelativeParent, "transform") === "none" && ghostRelativeParent !== document) {
              ghostRelativeParent = ghostRelativeParent.parentNode;
            }
            if (ghostRelativeParent !== document.body && ghostRelativeParent !== document.documentElement) {
              if (ghostRelativeParent === document) ghostRelativeParent = getWindowScrollingElement();
              rect.top += ghostRelativeParent.scrollTop;
              rect.left += ghostRelativeParent.scrollLeft;
            } else {
              ghostRelativeParent = getWindowScrollingElement();
            }
            ghostRelativeParentInitialScroll = getRelativeScrollOffset(ghostRelativeParent);
          }
          ghostEl = dragEl.cloneNode(true);
          toggleClass(ghostEl, options.ghostClass, false);
          toggleClass(ghostEl, options.fallbackClass, true);
          toggleClass(ghostEl, options.dragClass, true);
          css(ghostEl, "transition", "");
          css(ghostEl, "transform", "");
          css(ghostEl, "box-sizing", "border-box");
          css(ghostEl, "margin", 0);
          css(ghostEl, "top", rect.top);
          css(ghostEl, "left", rect.left);
          css(ghostEl, "width", rect.width);
          css(ghostEl, "height", rect.height);
          css(ghostEl, "opacity", "0.8");
          css(ghostEl, "position", PositionGhostAbsolutely ? "absolute" : "fixed");
          css(ghostEl, "zIndex", "100000");
          css(ghostEl, "pointerEvents", "none");
          Sortable.ghost = ghostEl;
          container.appendChild(ghostEl);
          css(ghostEl, "transform-origin", tapDistanceLeft / parseInt(ghostEl.style.width) * 100 + "% " + tapDistanceTop / parseInt(ghostEl.style.height) * 100 + "%");
        }
      },
      _onDragStart: function _onDragStart(evt, fallback) {
        var _this = this;
        var dataTransfer = evt.dataTransfer;
        var options = _this.options;
        pluginEvent2("dragStart", this, {
          evt
        });
        if (Sortable.eventCanceled) {
          this._onDrop();
          return;
        }
        pluginEvent2("setupClone", this);
        if (!Sortable.eventCanceled) {
          cloneEl = clone(dragEl);
          cloneEl.removeAttribute("id");
          cloneEl.draggable = false;
          cloneEl.style["will-change"] = "";
          this._hideClone();
          toggleClass(cloneEl, this.options.chosenClass, false);
          Sortable.clone = cloneEl;
        }
        _this.cloneId = _nextTick(function() {
          pluginEvent2("clone", _this);
          if (Sortable.eventCanceled) return;
          if (!_this.options.removeCloneOnHide) {
            rootEl.insertBefore(cloneEl, dragEl);
          }
          _this._hideClone();
          _dispatchEvent({
            sortable: _this,
            name: "clone"
          });
        });
        !fallback && toggleClass(dragEl, options.dragClass, true);
        if (fallback) {
          ignoreNextClick = true;
          _this._loopId = setInterval(_this._emulateDragOver, 50);
        } else {
          off(document, "mouseup", _this._onDrop);
          off(document, "touchend", _this._onDrop);
          off(document, "touchcancel", _this._onDrop);
          if (dataTransfer) {
            dataTransfer.effectAllowed = "move";
            options.setData && options.setData.call(_this, dataTransfer, dragEl);
          }
          on(document, "drop", _this);
          css(dragEl, "transform", "translateZ(0)");
        }
        awaitingDragStarted = true;
        _this._dragStartId = _nextTick(_this._dragStarted.bind(_this, fallback, evt));
        on(document, "selectstart", _this);
        moved = true;
        window.getSelection().removeAllRanges();
        if (Safari) {
          css(document.body, "user-select", "none");
        }
      },
      // Returns true - if no further action is needed (either inserted or another condition)
      _onDragOver: function _onDragOver(evt) {
        var el = this.el, target = evt.target, dragRect, targetRect, revert, options = this.options, group = options.group, activeSortable = Sortable.active, isOwner = activeGroup === group, canSort = options.sort, fromSortable = putSortable || activeSortable, vertical, _this = this, completedFired = false;
        if (_silent) return;
        function dragOverEvent(name, extra) {
          pluginEvent2(name, _this, _objectSpread2({
            evt,
            isOwner,
            axis: vertical ? "vertical" : "horizontal",
            revert,
            dragRect,
            targetRect,
            canSort,
            fromSortable,
            target,
            completed,
            onMove: function onMove(target2, after2) {
              return _onMove(rootEl, el, dragEl, dragRect, target2, getRect(target2), evt, after2);
            },
            changed
          }, extra));
        }
        function capture() {
          dragOverEvent("dragOverAnimationCapture");
          _this.captureAnimationState();
          if (_this !== fromSortable) {
            fromSortable.captureAnimationState();
          }
        }
        function completed(insertion) {
          dragOverEvent("dragOverCompleted", {
            insertion
          });
          if (insertion) {
            if (isOwner) {
              activeSortable._hideClone();
            } else {
              activeSortable._showClone(_this);
            }
            if (_this !== fromSortable) {
              toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : activeSortable.options.ghostClass, false);
              toggleClass(dragEl, options.ghostClass, true);
            }
            if (putSortable !== _this && _this !== Sortable.active) {
              putSortable = _this;
            } else if (_this === Sortable.active && putSortable) {
              putSortable = null;
            }
            if (fromSortable === _this) {
              _this._ignoreWhileAnimating = target;
            }
            _this.animateAll(function() {
              dragOverEvent("dragOverAnimationComplete");
              _this._ignoreWhileAnimating = null;
            });
            if (_this !== fromSortable) {
              fromSortable.animateAll();
              fromSortable._ignoreWhileAnimating = null;
            }
          }
          if (target === dragEl && !dragEl.animated || target === el && !target.animated) {
            lastTarget = null;
          }
          if (!options.dragoverBubble && !evt.rootEl && target !== document) {
            dragEl.parentNode[expando]._isOutsideThisEl(evt.target);
            !insertion && nearestEmptyInsertDetectEvent(evt);
          }
          !options.dragoverBubble && evt.stopPropagation && evt.stopPropagation();
          return completedFired = true;
        }
        function changed() {
          newIndex = index(dragEl);
          newDraggableIndex = index(dragEl, options.draggable);
          _dispatchEvent({
            sortable: _this,
            name: "change",
            toEl: el,
            newIndex,
            newDraggableIndex,
            originalEvent: evt
          });
        }
        if (evt.preventDefault !== void 0) {
          evt.cancelable && evt.preventDefault();
        }
        target = closest(target, options.draggable, el, true);
        dragOverEvent("dragOver");
        if (Sortable.eventCanceled) return completedFired;
        if (dragEl.contains(evt.target) || target.animated && target.animatingX && target.animatingY || _this._ignoreWhileAnimating === target) {
          return completed(false);
        }
        ignoreNextClick = false;
        if (activeSortable && !options.disabled && (isOwner ? canSort || (revert = parentEl !== rootEl) : putSortable === this || (this.lastPutMode = activeGroup.checkPull(this, activeSortable, dragEl, evt)) && group.checkPut(this, activeSortable, dragEl, evt))) {
          vertical = this._getDirection(evt, target) === "vertical";
          dragRect = getRect(dragEl);
          dragOverEvent("dragOverValid");
          if (Sortable.eventCanceled) return completedFired;
          if (revert) {
            parentEl = rootEl;
            capture();
            this._hideClone();
            dragOverEvent("revert");
            if (!Sortable.eventCanceled) {
              if (nextEl) {
                rootEl.insertBefore(dragEl, nextEl);
              } else {
                rootEl.appendChild(dragEl);
              }
            }
            return completed(true);
          }
          var elLastChild = lastChild(el, options.draggable);
          if (!elLastChild || _ghostIsLast(evt, vertical, this) && !elLastChild.animated) {
            if (elLastChild === dragEl) {
              return completed(false);
            }
            if (elLastChild && el === evt.target) {
              target = elLastChild;
            }
            if (target) {
              targetRect = getRect(target);
            }
            if (_onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, !!target) !== false) {
              capture();
              try {
                if (elLastChild && elLastChild.nextSibling) {
                  el.insertBefore(dragEl, elLastChild.nextSibling);
                } else {
                  el.appendChild(dragEl);
                }
              } catch (err) {
                return completed(false);
              }
              parentEl = el;
              changed();
              return completed(true);
            }
          } else if (elLastChild && _ghostIsFirst(evt, vertical, this)) {
            var firstChild = getChild(el, 0, options, true);
            if (firstChild === dragEl) {
              return completed(false);
            }
            target = firstChild;
            targetRect = getRect(target);
            if (_onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, false) !== false) {
              capture();
              try {
                el.insertBefore(dragEl, firstChild);
              } catch (err) {
                return completed(false);
              }
              parentEl = el;
              changed();
              return completed(true);
            }
          } else if (target.parentNode === el) {
            targetRect = getRect(target);
            var direction = 0, targetBeforeFirstSwap, differentLevel = dragEl.parentNode !== el, differentRowCol = !_dragElInRowColumn(dragEl.animated && dragEl.toRect || dragRect, target.animated && target.toRect || targetRect, vertical), side1 = vertical ? "top" : "left", scrolledPastTop = isScrolledPast(target, "top", "top") || isScrolledPast(dragEl, "top", "top"), scrollBefore = scrolledPastTop ? scrolledPastTop.scrollTop : void 0;
            if (lastTarget !== target) {
              targetBeforeFirstSwap = targetRect[side1];
              pastFirstInvertThresh = false;
              isCircumstantialInvert = !differentRowCol && options.invertSwap || differentLevel;
            }
            direction = _getSwapDirection(evt, target, targetRect, vertical, differentRowCol ? 1 : options.swapThreshold, options.invertedSwapThreshold == null ? options.swapThreshold : options.invertedSwapThreshold, isCircumstantialInvert, lastTarget === target, _isRtl(el, vertical));
            var sibling;
            if (direction !== 0) {
              var dragIndex = index(dragEl);
              do {
                dragIndex -= direction;
                sibling = parentEl.children[dragIndex];
              } while (sibling && (css(sibling, "display") === "none" || sibling === ghostEl));
            }
            if (direction === 0 || sibling === target) {
              return completed(false);
            }
            lastTarget = target;
            lastDirection = direction;
            var nextSibling = target.nextElementSibling, after = false;
            after = direction === 1;
            var moveVector = _onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, after);
            if (moveVector !== false) {
              if (moveVector === 1 || moveVector === -1) {
                after = moveVector === 1;
              }
              _silent = true;
              setTimeout(_unsilent, 30);
              capture();
              try {
                if (after && !nextSibling) {
                  el.appendChild(dragEl);
                } else {
                  target.parentNode.insertBefore(dragEl, after ? nextSibling : target);
                }
              } catch (err) {
                return completed(false);
              }
              if (scrolledPastTop) {
                scrollBy(scrolledPastTop, 0, scrollBefore - scrolledPastTop.scrollTop);
              }
              parentEl = dragEl.parentNode;
              if (targetBeforeFirstSwap !== void 0 && !isCircumstantialInvert) {
                targetMoveDistance = Math.abs(targetBeforeFirstSwap - getRect(target)[side1]);
              }
              changed();
              return completed(true);
            }
          }
          if (el.contains(dragEl)) {
            return completed(false);
          }
        }
        return false;
      },
      _ignoreWhileAnimating: null,
      _offMoveEvents: function _offMoveEvents() {
        off(document, "mousemove", this._onTouchMove);
        off(document, "touchmove", this._onTouchMove);
        off(document, "pointermove", this._onTouchMove);
        off(document, "dragover", nearestEmptyInsertDetectEvent);
        off(document, "mousemove", nearestEmptyInsertDetectEvent);
        off(document, "touchmove", nearestEmptyInsertDetectEvent);
      },
      _offUpEvents: function _offUpEvents() {
        var ownerDocument = this.el.ownerDocument;
        off(ownerDocument, "mouseup", this._onDrop);
        off(ownerDocument, "touchend", this._onDrop);
        off(ownerDocument, "pointerup", this._onDrop);
        off(ownerDocument, "pointercancel", this._onDrop);
        off(ownerDocument, "touchcancel", this._onDrop);
        off(document, "selectstart", this);
      },
      _onDrop: function _onDrop(evt) {
        var el = this.el, options = this.options;
        newIndex = index(dragEl);
        newDraggableIndex = index(dragEl, options.draggable);
        pluginEvent2("drop", this, {
          evt
        });
        parentEl = dragEl && dragEl.parentNode;
        newIndex = index(dragEl);
        newDraggableIndex = index(dragEl, options.draggable);
        if (Sortable.eventCanceled) {
          this._nulling();
          return;
        }
        awaitingDragStarted = false;
        isCircumstantialInvert = false;
        pastFirstInvertThresh = false;
        clearInterval(this._loopId);
        clearTimeout(this._dragStartTimer);
        _cancelNextTick(this.cloneId);
        _cancelNextTick(this._dragStartId);
        if (this.nativeDraggable) {
          off(document, "drop", this);
          off(el, "dragstart", this._onDragStart);
        }
        this._offMoveEvents();
        this._offUpEvents();
        if (Safari) {
          css(document.body, "user-select", "");
        }
        css(dragEl, "transform", "");
        if (evt) {
          if (moved) {
            evt.cancelable && evt.preventDefault();
            !options.dropBubble && evt.stopPropagation();
          }
          ghostEl && ghostEl.parentNode && ghostEl.parentNode.removeChild(ghostEl);
          if (rootEl === parentEl || putSortable && putSortable.lastPutMode !== "clone") {
            cloneEl && cloneEl.parentNode && cloneEl.parentNode.removeChild(cloneEl);
          }
          if (dragEl) {
            if (this.nativeDraggable) {
              off(dragEl, "dragend", this);
            }
            _disableDraggable(dragEl);
            dragEl.style["will-change"] = "";
            if (moved && !awaitingDragStarted) {
              toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : this.options.ghostClass, false);
            }
            toggleClass(dragEl, this.options.chosenClass, false);
            _dispatchEvent({
              sortable: this,
              name: "unchoose",
              toEl: parentEl,
              newIndex: null,
              newDraggableIndex: null,
              originalEvent: evt
            });
            if (rootEl !== parentEl) {
              if (newIndex >= 0) {
                _dispatchEvent({
                  rootEl: parentEl,
                  name: "add",
                  toEl: parentEl,
                  fromEl: rootEl,
                  originalEvent: evt
                });
                _dispatchEvent({
                  sortable: this,
                  name: "remove",
                  toEl: parentEl,
                  originalEvent: evt
                });
                _dispatchEvent({
                  rootEl: parentEl,
                  name: "sort",
                  toEl: parentEl,
                  fromEl: rootEl,
                  originalEvent: evt
                });
                _dispatchEvent({
                  sortable: this,
                  name: "sort",
                  toEl: parentEl,
                  originalEvent: evt
                });
              }
              putSortable && putSortable.save();
            } else {
              if (newIndex !== oldIndex) {
                if (newIndex >= 0) {
                  _dispatchEvent({
                    sortable: this,
                    name: "update",
                    toEl: parentEl,
                    originalEvent: evt
                  });
                  _dispatchEvent({
                    sortable: this,
                    name: "sort",
                    toEl: parentEl,
                    originalEvent: evt
                  });
                }
              }
            }
            if (Sortable.active) {
              if (newIndex == null || newIndex === -1) {
                newIndex = oldIndex;
                newDraggableIndex = oldDraggableIndex;
              }
              _dispatchEvent({
                sortable: this,
                name: "end",
                toEl: parentEl,
                originalEvent: evt
              });
              this.save();
            }
          }
        }
        this._nulling();
      },
      _nulling: function _nulling() {
        pluginEvent2("nulling", this);
        rootEl = dragEl = parentEl = ghostEl = nextEl = cloneEl = lastDownEl = cloneHidden = tapEvt = touchEvt = moved = newIndex = newDraggableIndex = oldIndex = oldDraggableIndex = lastTarget = lastDirection = putSortable = activeGroup = Sortable.dragged = Sortable.ghost = Sortable.clone = Sortable.active = null;
        var el = this.el;
        savedInputChecked.forEach(function(checkEl) {
          if (el.contains(checkEl)) {
            checkEl.checked = true;
          }
        });
        savedInputChecked.length = lastDx = lastDy = 0;
      },
      handleEvent: function handleEvent(evt) {
        switch (evt.type) {
          case "drop":
          case "dragend":
            this._onDrop(evt);
            break;
          case "dragenter":
          case "dragover":
            if (dragEl) {
              this._onDragOver(evt);
              _globalDragOver(evt);
            }
            break;
          case "selectstart":
            evt.preventDefault();
            break;
        }
      },
      /**
       * Serializes the item into an array of string.
       * @returns {String[]}
       */
      toArray: function toArray() {
        var order = [], el, children = this.el.children, i10 = 0, n9 = children.length, options = this.options;
        for (; i10 < n9; i10++) {
          el = children[i10];
          if (closest(el, options.draggable, this.el, false)) {
            order.push(el.getAttribute(options.dataIdAttr) || _generateId(el));
          }
        }
        return order;
      },
      /**
       * Sorts the elements according to the array.
       * @param  {String[]}  order  order of the items
       */
      sort: function sort(order, useAnimation) {
        var items = {}, rootEl2 = this.el;
        this.toArray().forEach(function(id, i10) {
          var el = rootEl2.children[i10];
          if (closest(el, this.options.draggable, rootEl2, false)) {
            items[id] = el;
          }
        }, this);
        useAnimation && this.captureAnimationState();
        order.forEach(function(id) {
          if (items[id]) {
            rootEl2.removeChild(items[id]);
            rootEl2.appendChild(items[id]);
          }
        });
        useAnimation && this.animateAll();
      },
      /**
       * Save the current sorting
       */
      save: function save() {
        var store = this.options.store;
        store && store.set && store.set(this);
      },
      /**
       * For each element in the set, get the first element that matches the selector by testing the element itself and traversing up through its ancestors in the DOM tree.
       * @param   {HTMLElement}  el
       * @param   {String}       [selector]  default: `options.draggable`
       * @returns {HTMLElement|null}
       */
      closest: function closest$1(el, selector) {
        return closest(el, selector || this.options.draggable, this.el, false);
      },
      /**
       * Set/get option
       * @param   {string} name
       * @param   {*}      [value]
       * @returns {*}
       */
      option: function option(name, value) {
        var options = this.options;
        if (value === void 0) {
          return options[name];
        } else {
          var modifiedValue = PluginManager.modifyOption(this, name, value);
          if (typeof modifiedValue !== "undefined") {
            options[name] = modifiedValue;
          } else {
            options[name] = value;
          }
          if (name === "group") {
            _prepareGroup(options);
          }
        }
      },
      /**
       * Destroy
       */
      destroy: function destroy() {
        pluginEvent2("destroy", this);
        var el = this.el;
        el[expando] = null;
        off(el, "mousedown", this._onTapStart);
        off(el, "touchstart", this._onTapStart);
        off(el, "pointerdown", this._onTapStart);
        if (this.nativeDraggable) {
          off(el, "dragover", this);
          off(el, "dragenter", this);
        }
        Array.prototype.forEach.call(el.querySelectorAll("[draggable]"), function(el2) {
          el2.removeAttribute("draggable");
        });
        this._onDrop();
        this._disableDelayedDragEvents();
        sortables.splice(sortables.indexOf(this.el), 1);
        this.el = el = null;
      },
      _hideClone: function _hideClone() {
        if (!cloneHidden) {
          pluginEvent2("hideClone", this);
          if (Sortable.eventCanceled) return;
          css(cloneEl, "display", "none");
          if (this.options.removeCloneOnHide && cloneEl.parentNode) {
            cloneEl.parentNode.removeChild(cloneEl);
          }
          cloneHidden = true;
        }
      },
      _showClone: function _showClone(putSortable2) {
        if (putSortable2.lastPutMode !== "clone") {
          this._hideClone();
          return;
        }
        if (cloneHidden) {
          pluginEvent2("showClone", this);
          if (Sortable.eventCanceled) return;
          if (dragEl.parentNode == rootEl && !this.options.group.revertClone) {
            rootEl.insertBefore(cloneEl, dragEl);
          } else if (nextEl) {
            rootEl.insertBefore(cloneEl, nextEl);
          } else {
            rootEl.appendChild(cloneEl);
          }
          if (this.options.group.revertClone) {
            this.animate(dragEl, cloneEl);
          }
          css(cloneEl, "display", "");
          cloneHidden = false;
        }
      }
    };
    if (documentExists) {
      on(document, "touchmove", function(evt) {
        if ((Sortable.active || awaitingDragStarted) && evt.cancelable) {
          evt.preventDefault();
        }
      });
    }
    Sortable.utils = {
      on,
      off,
      css,
      find,
      is: function is(el, selector) {
        return !!closest(el, selector, el, false);
      },
      extend,
      throttle,
      closest,
      toggleClass,
      clone,
      index,
      nextTick: _nextTick,
      cancelNextTick: _cancelNextTick,
      detectDirection: _detectDirection,
      getChild,
      expando
    };
    Sortable.get = function(element) {
      return element[expando];
    };
    Sortable.mount = function() {
      for (var _len = arguments.length, plugins2 = new Array(_len), _key = 0; _key < _len; _key++) {
        plugins2[_key] = arguments[_key];
      }
      if (plugins2[0].constructor === Array) plugins2 = plugins2[0];
      plugins2.forEach(function(plugin) {
        if (!plugin.prototype || !plugin.prototype.constructor) {
          throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(plugin));
        }
        if (plugin.utils) Sortable.utils = _objectSpread2(_objectSpread2({}, Sortable.utils), plugin.utils);
        PluginManager.mount(plugin);
      });
    };
    Sortable.create = function(el, options) {
      return new Sortable(el, options);
    };
    Sortable.version = version;
    autoScrolls = [];
    scrolling = false;
    autoScroll = throttle(function(evt, options, rootEl2, isFallback) {
      if (!options.scroll) return;
      var x3 = (evt.touches ? evt.touches[0] : evt).clientX, y4 = (evt.touches ? evt.touches[0] : evt).clientY, sens = options.scrollSensitivity, speed = options.scrollSpeed, winScroller = getWindowScrollingElement();
      var scrollThisInstance = false, scrollCustomFn;
      if (scrollRootEl !== rootEl2) {
        scrollRootEl = rootEl2;
        clearAutoScrolls();
        scrollEl = options.scroll;
        scrollCustomFn = options.scrollFn;
        if (scrollEl === true) {
          scrollEl = getParentAutoScrollElement(rootEl2, true);
        }
      }
      var layersOut = 0;
      var currentParent = scrollEl;
      do {
        var el = currentParent, rect = getRect(el), top2 = rect.top, bottom = rect.bottom, left = rect.left, right = rect.right, width = rect.width, height = rect.height, canScrollX = void 0, canScrollY = void 0, scrollWidth = el.scrollWidth, scrollHeight = el.scrollHeight, elCSS = css(el), scrollPosX = el.scrollLeft, scrollPosY = el.scrollTop;
        if (el === winScroller) {
          canScrollX = width < scrollWidth && (elCSS.overflowX === "auto" || elCSS.overflowX === "scroll" || elCSS.overflowX === "visible");
          canScrollY = height < scrollHeight && (elCSS.overflowY === "auto" || elCSS.overflowY === "scroll" || elCSS.overflowY === "visible");
        } else {
          canScrollX = width < scrollWidth && (elCSS.overflowX === "auto" || elCSS.overflowX === "scroll");
          canScrollY = height < scrollHeight && (elCSS.overflowY === "auto" || elCSS.overflowY === "scroll");
        }
        var vx = canScrollX && (Math.abs(right - x3) <= sens && scrollPosX + width < scrollWidth) - (Math.abs(left - x3) <= sens && !!scrollPosX);
        var vy = canScrollY && (Math.abs(bottom - y4) <= sens && scrollPosY + height < scrollHeight) - (Math.abs(top2 - y4) <= sens && !!scrollPosY);
        if (!autoScrolls[layersOut]) {
          for (var i10 = 0; i10 <= layersOut; i10++) {
            if (!autoScrolls[i10]) {
              autoScrolls[i10] = {};
            }
          }
        }
        if (autoScrolls[layersOut].vx != vx || autoScrolls[layersOut].vy != vy || autoScrolls[layersOut].el !== el) {
          autoScrolls[layersOut].el = el;
          autoScrolls[layersOut].vx = vx;
          autoScrolls[layersOut].vy = vy;
          clearInterval(autoScrolls[layersOut].pid);
          if (vx != 0 || vy != 0) {
            scrollThisInstance = true;
            autoScrolls[layersOut].pid = setInterval(function() {
              if (isFallback && this.layer === 0) {
                Sortable.active._onTouchMove(touchEvt$1);
              }
              var scrollOffsetY = autoScrolls[this.layer].vy ? autoScrolls[this.layer].vy * speed : 0;
              var scrollOffsetX = autoScrolls[this.layer].vx ? autoScrolls[this.layer].vx * speed : 0;
              if (typeof scrollCustomFn === "function") {
                if (scrollCustomFn.call(Sortable.dragged.parentNode[expando], scrollOffsetX, scrollOffsetY, evt, touchEvt$1, autoScrolls[this.layer].el) !== "continue") {
                  return;
                }
              }
              scrollBy(autoScrolls[this.layer].el, scrollOffsetX, scrollOffsetY);
            }.bind({
              layer: layersOut
            }), 24);
          }
        }
        layersOut++;
      } while (options.bubbleScroll && currentParent !== winScroller && (currentParent = getParentAutoScrollElement(currentParent, false)));
      scrolling = scrollThisInstance;
    }, 30);
    drop = function drop2(_ref) {
      var originalEvent = _ref.originalEvent, putSortable2 = _ref.putSortable, dragEl2 = _ref.dragEl, activeSortable = _ref.activeSortable, dispatchSortableEvent = _ref.dispatchSortableEvent, hideGhostForTarget = _ref.hideGhostForTarget, unhideGhostForTarget = _ref.unhideGhostForTarget;
      if (!originalEvent) return;
      var toSortable = putSortable2 || activeSortable;
      hideGhostForTarget();
      var touch = originalEvent.changedTouches && originalEvent.changedTouches.length ? originalEvent.changedTouches[0] : originalEvent;
      var target = document.elementFromPoint(touch.clientX, touch.clientY);
      unhideGhostForTarget();
      if (toSortable && !toSortable.el.contains(target)) {
        dispatchSortableEvent("spill");
        this.onSpill({
          dragEl: dragEl2,
          putSortable: putSortable2
        });
      }
    };
    Revert.prototype = {
      startIndex: null,
      dragStart: function dragStart(_ref2) {
        var oldDraggableIndex2 = _ref2.oldDraggableIndex;
        this.startIndex = oldDraggableIndex2;
      },
      onSpill: function onSpill(_ref3) {
        var dragEl2 = _ref3.dragEl, putSortable2 = _ref3.putSortable;
        this.sortable.captureAnimationState();
        if (putSortable2) {
          putSortable2.captureAnimationState();
        }
        var nextSibling = getChild(this.sortable.el, this.startIndex, this.options);
        if (nextSibling) {
          this.sortable.el.insertBefore(dragEl2, nextSibling);
        } else {
          this.sortable.el.appendChild(dragEl2);
        }
        this.sortable.animateAll();
        if (putSortable2) {
          putSortable2.animateAll();
        }
      },
      drop
    };
    _extends(Revert, {
      pluginName: "revertOnSpill"
    });
    Remove.prototype = {
      onSpill: function onSpill2(_ref4) {
        var dragEl2 = _ref4.dragEl, putSortable2 = _ref4.putSortable;
        var parentSortable = putSortable2 || this.sortable;
        parentSortable.captureAnimationState();
        dragEl2.parentNode && dragEl2.parentNode.removeChild(dragEl2);
        parentSortable.animateAll();
      },
      drop
    };
    _extends(Remove, {
      pluginName: "removeOnSpill"
    });
    OnSpill = [Remove, Revert];
    sortable_core_esm_default = Sortable;
  }
});

// frontend/src/resources/sortable.ts
var sortable_exports = {};
__export(sortable_exports, {
  default: () => sortable_default
});
var sortable_default;
var init_sortable = __esm({
  "frontend/src/resources/sortable.ts"() {
    init_sortable_core_esm();
    sortable_core_esm_default.mount(OnSpill);
    sortable_core_esm_default.mount(new AutoScrollPlugin());
    sortable_default = sortable_core_esm_default;
  }
});

// frontend/src/components/swipe-todo-sortable.ts
var HaSortable;
var init_ha_sortable = __esm({
  "frontend/src/components/swipe-todo-sortable.ts"() {
    init_lit();
    init_decorators();
    init_fire_event();
    HaSortable = class extends i7 {
      constructor() {
        super(...arguments);
        this._sortableGeneration = 0;
        this.disabled = false;
        this.noStyle = false;
        this.invertSwap = false;
        this.rollback = true;
        // Workaround for connectedCallback just after disconnectedCallback (when dragging sortable with sortable children)
        this._shouldBeDestroy = false;
        this._handleUpdate = (evt) => {
          fireEvent(this, "item-moved", {
            newIndex: evt.newIndex,
            oldIndex: evt.oldIndex
          });
        };
        this._handleAdd = (evt) => {
          fireEvent(this, "item-added", {
            index: evt.newIndex,
            data: evt.item.sortableData,
            item: evt.item
          });
        };
        this._handleRemove = (evt) => {
          fireEvent(this, "item-removed", { index: evt.oldIndex });
        };
        this._handleEnd = async (evt) => {
          fireEvent(this, "drag-end");
          if (this.rollback && evt.item.placeholder) {
            evt.item.placeholder.replaceWith(evt.item);
            delete evt.item.placeholder;
          }
        };
        this._handleStart = () => {
          fireEvent(this, "drag-start");
        };
        this._handleChoose = (evt) => {
          fireEvent(this, "item-chosen");
          if (!this.rollback) return;
          evt.item.placeholder = document.createComment("sort-placeholder");
          evt.item.after(evt.item.placeholder);
        };
        this._handleUnchoose = () => {
          fireEvent(this, "item-unchosen");
        };
      }
      updated(changedProperties) {
        if (changedProperties.has("disabled") || changedProperties.has("options") || changedProperties.has("handleSelector")) {
          this._destroySortable();
          if (!this.disabled) {
            this._createSortable();
          }
        }
      }
      disconnectedCallback() {
        super.disconnectedCallback();
        this._shouldBeDestroy = true;
        setTimeout(() => {
          if (this._shouldBeDestroy) {
            this._destroySortable();
            this._shouldBeDestroy = false;
          }
        }, 1);
      }
      connectedCallback() {
        super.connectedCallback();
        this._shouldBeDestroy = false;
        if (this.hasUpdated && !this.disabled) {
          this._createSortable();
        }
      }
      createRenderRoot() {
        return this;
      }
      render() {
        if (this.noStyle) return A;
        return b`
      <style>
        .sortable-fallback {
          display: none !important;
        }

        .sortable-ghost {
          box-shadow: 0 0 0 2px var(--primary-color);
          background: rgba(var(--rgb-primary-color), 0.25);
          border-radius: var(--ha-border-radius-sm);
          opacity: 0.4;
        }

        .sortable-drag {
          border-radius: var(--ha-border-radius-sm);
          opacity: 1;
          background: var(--card-background-color);
          box-shadow: 0px 4px 8px 3px #00000026;
          cursor: grabbing;
        }
      </style>
    `;
      }
      async _createSortable() {
        if (this._sortable) return;
        const container = this.children[0];
        if (!container) return;
        const generation = ++this._sortableGeneration;
        const Sortable2 = (await Promise.resolve().then(() => (init_sortable(), sortable_exports))).default;
        if (generation !== this._sortableGeneration || this.disabled || this._shouldBeDestroy) {
          return;
        }
        const options = {
          scroll: true,
          // Force the autoscroll fallback because it works better than the native one
          forceAutoScrollFallback: true,
          scrollSpeed: 20,
          animation: 150,
          ...this.options,
          onChoose: this._handleChoose,
          onUnchoose: this._handleUnchoose,
          onStart: this._handleStart,
          onEnd: this._handleEnd,
          onUpdate: this._handleUpdate,
          onAdd: this._handleAdd,
          onRemove: this._handleRemove
        };
        if (this.draggableSelector) {
          options.draggable = this.draggableSelector;
        }
        if (this.handleSelector) {
          options.handle = this.handleSelector;
        }
        if (this.invertSwap !== void 0) {
          options.invertSwap = this.invertSwap;
        }
        if (this.group) {
          options.group = this.group;
        }
        if (this.filter) {
          options.filter = this.filter;
        }
        this._sortable = new Sortable2(container, options);
      }
      _destroySortable() {
        this._sortableGeneration++;
        if (!this._sortable) return;
        this._sortable.destroy();
        this._sortable = void 0;
      }
    };
    __decorateClass([
      n6({ type: Boolean })
    ], HaSortable.prototype, "disabled", 2);
    __decorateClass([
      n6({ type: Boolean, attribute: "no-style" })
    ], HaSortable.prototype, "noStyle", 2);
    __decorateClass([
      n6({ type: String, attribute: "draggable-selector" })
    ], HaSortable.prototype, "draggableSelector", 2);
    __decorateClass([
      n6({ type: String, attribute: "handle-selector" })
    ], HaSortable.prototype, "handleSelector", 2);
    __decorateClass([
      n6({ type: String, attribute: "filter" })
    ], HaSortable.prototype, "filter", 2);
    __decorateClass([
      n6({ type: String })
    ], HaSortable.prototype, "group", 2);
    __decorateClass([
      n6({ type: Boolean, attribute: "invert-swap" })
    ], HaSortable.prototype, "invertSwap", 2);
    __decorateClass([
      n6({ attribute: false })
    ], HaSortable.prototype, "options", 2);
    __decorateClass([
      n6({ type: Boolean })
    ], HaSortable.prototype, "rollback", 2);
    HaSortable = __decorateClass([
      t6("swipe-todo-sortable")
    ], HaSortable);
  }
});

// stc-empty:components/ha-svg-icon
var init_ha_svg_icon = __esm({
  "stc-empty:components/ha-svg-icon"() {
  }
});

// stc-empty:components/item/ha-list-item-option
var init_ha_list_item_option = __esm({
  "stc-empty:components/item/ha-list-item-option"() {
  }
});

// stc-empty:components/list/ha-list-selectable
var init_ha_list_selectable = __esm({
  "stc-empty:components/list/ha-list-selectable"() {
  }
});

// stc-empty:components/input/ha-input
var init_ha_input = __esm({
  "stc-empty:components/input/ha-input"() {
  }
});

// frontend/src/common/array/literal-includes.ts
var arrayLiteralIncludes;
var init_literal_includes = __esm({
  "frontend/src/common/array/literal-includes.ts"() {
    arrayLiteralIncludes = (array) => (searchElement, fromIndex) => array.includes(searchElement, fromIndex);
  }
});

// frontend/src/data/entity/entity.ts
var UNAVAILABLE, UNKNOWN, OFF, OFF_STATES, isOffState;
var init_entity = __esm({
  "frontend/src/data/entity/entity.ts"() {
    init_literal_includes();
    UNAVAILABLE = "unavailable";
    UNKNOWN = "unknown";
    OFF = "off";
    OFF_STATES = [UNAVAILABLE, UNKNOWN, OFF];
    isOffState = arrayLiteralIncludes(OFF_STATES);
  }
});

// frontend/src/common/entity/compute_domain.ts
var computeDomain;
var init_compute_domain = __esm({
  "frontend/src/common/entity/compute_domain.ts"() {
    computeDomain = (entityId) => entityId.substring(0, entityId.indexOf("."));
  }
});

// frontend/src/data/todo.ts
var TodoSortMode, getTodoLists, subscribeItems, updateItem, createItem, deleteItems, moveItem, normalizeTodoSummary, findDuplicateTodoItems, TODO_SWIPE_MAX_TRIGGER_DISTANCE, getTodoToggleAnimationPosition, getTodoSwipeAction, getStatusChangeMove;
var init_todo = __esm({
  "frontend/src/data/todo.ts"() {
    init_compute_domain();
    init_compare();
    init_entity();
    TodoSortMode = /* @__PURE__ */ ((TodoSortMode2) => {
      TodoSortMode2["NONE"] = "none";
      TodoSortMode2["ALPHA_ASC"] = "alpha_asc";
      TodoSortMode2["ALPHA_DESC"] = "alpha_desc";
      TodoSortMode2["DUEDATE_ASC"] = "duedate_asc";
      TodoSortMode2["DUEDATE_DESC"] = "duedate_desc";
      return TodoSortMode2;
    })(TodoSortMode || {});
    getTodoLists = (states, entities, formatEntityName, language, includeHidden = true) => Object.keys(states).filter(
      (entityId) => computeDomain(entityId) === "todo" && states[entityId].state !== UNAVAILABLE && (includeHidden || entities[entityId]?.hidden !== true)
    ).map((entityId) => ({
      ...states[entityId],
      entity_id: entityId,
      name: formatEntityName(states[entityId])
    })).sort((a4, b4) => stringCompare(a4.name, b4.name, language));
    subscribeItems = (connection, entity_id, callback) => connection.subscribeMessage(callback, {
      type: "todo/item/subscribe",
      entity_id
    });
    updateItem = (callService, entity_id, item) => callService(
      "todo",
      "update_item",
      {
        item: item.uid,
        rename: item.summary || void 0,
        status: item.status,
        description: item.description,
        due_datetime: item.due?.includes("T") ? item.due : void 0,
        due_date: item.due === void 0 || item.due?.includes("T") ? void 0 : item.due
      },
      { entity_id }
    );
    createItem = (callService, entity_id, item) => callService(
      "todo",
      "add_item",
      {
        item: item.summary,
        description: item.description || void 0,
        due_datetime: item.due?.includes("T") ? item.due : void 0,
        due_date: item.due === void 0 || item.due?.includes("T") ? void 0 : item.due
      },
      { entity_id }
    );
    deleteItems = (callService, entity_id, uids) => callService(
      "todo",
      "remove_item",
      {
        item: uids
      },
      { entity_id }
    );
    moveItem = (callWS, entity_id, uid, previous_uid) => callWS({
      type: "todo/item/move",
      entity_id,
      uid,
      previous_uid
    });
    normalizeTodoSummary = (summary, language) => summary.trim().replace(/\s+/g, " ").toLocaleLowerCase(language);
    findDuplicateTodoItems = (items, language) => {
      const groups = /* @__PURE__ */ new Map();
      for (const item of items) {
        const key = normalizeTodoSummary(item.summary, language);
        if (!key) {
          continue;
        }
        const group = groups.get(key);
        if (group) {
          group.push(item);
        } else {
          groups.set(key, [item]);
        }
      }
      const duplicates = [];
      for (const group of groups.values()) {
        if (group.length < 2) {
          continue;
        }
        const keep = group.find((item) => item.status !== "completed" /* Completed */) ?? group[0];
        duplicates.push(...group.filter((item) => item !== keep));
      }
      return duplicates;
    };
    TODO_SWIPE_MAX_TRIGGER_DISTANCE = 200;
    getTodoToggleAnimationPosition = (progress, itemWidth, startY) => {
      const excursion = Math.min(itemWidth / 2, TODO_SWIPE_MAX_TRIGGER_DISTANCE);
      const remaining = 1 - progress;
      return {
        x: 4 * excursion * progress * remaining,
        y: startY * remaining * remaining * (1 + 2 * progress)
      };
    };
    getTodoSwipeAction = (status, direction, canDelete) => {
      if (status !== "completed" /* Completed */) {
        return "complete";
      }
      if (direction === "end") {
        return "uncomplete";
      }
      return canDelete ? "delete" : void 0;
    };
    getStatusChangeMove = (items, uid, status) => {
      const currentIndex = items.findIndex((item) => item.uid === uid);
      if (currentIndex === -1) {
        return void 0;
      }
      const others = items.filter((item) => item.uid !== uid);
      let index2 = -1;
      if (status === "completed" /* Completed */) {
        index2 = others.findIndex(
          (item) => item.status === "completed" /* Completed */
        );
      } else {
        for (let i10 = others.length - 1; i10 >= 0; i10--) {
          if (others[i10].status === "needs_action" /* NeedsAction */) {
            index2 = i10 + 1;
            break;
          }
        }
      }
      if (index2 === -1 || index2 === currentIndex) {
        return void 0;
      }
      return { index: index2, previousUid: index2 ? others[index2 - 1].uid : void 0 };
    };
  }
});

// src/shims/show-dialog-box.ts
var DIALOG_TAG, loadGenericDialog, plainText, showDialogHelper, showAlertDialog, showConfirmationDialog;
var init_show_dialog_box = __esm({
  "src/shims/show-dialog-box.ts"() {
    init_fire_event();
    init_ha_runtime();
    DIALOG_TAG = "dialog-box";
    loadGenericDialog = () => (
      // Private, but stable for years; with no items it only shows the dialog
      loadBuiltInDialog(DIALOG_TAG, (probe) => probe._clearCompletedItems())
    );
    plainText = (params) => [params.title, typeof params.text === "string" ? params.text : ""].filter(Boolean).join("\n\n");
    showDialogHelper = async (element, dialogParams, extra) => {
      try {
        await loadGenericDialog();
      } catch (err) {
        console.warn("swipe-todo-card: falling back to browser dialogs", err);
        const result = extra?.confirmation ? window.confirm(plainText(dialogParams)) : (window.alert(plainText(dialogParams)), true);
        (result ? dialogParams.confirm : dialogParams.cancel)?.();
        return result;
      }
      return new Promise((resolve) => {
        const origCancel = dialogParams.cancel;
        const origConfirm = dialogParams.confirm;
        fireEvent(element, "show-dialog", {
          dialogTag: DIALOG_TAG,
          dialogImport: loadGenericDialog,
          addHistory: dialogParams.addHistory,
          dialogParams: {
            ...dialogParams,
            ...extra,
            cancel: () => {
              resolve(false);
              origCancel?.();
            },
            confirm: (out) => {
              resolve(true);
              origConfirm?.(out);
            }
          }
        });
      });
    };
    showAlertDialog = (element, dialogParams) => showDialogHelper(element, dialogParams);
    showConfirmationDialog = (element, dialogParams) => showDialogHelper(element, dialogParams, { confirmation: true });
  }
});

// src/shims/show-dialog-todo-item-editor.ts
var DIALOG_TAG2, loadTodoItemEditDialog, showTodoItemEditDialog;
var init_show_dialog_todo_item_editor = __esm({
  "src/shims/show-dialog-todo-item-editor.ts"() {
    init_fire_event();
    init_ha_runtime();
    DIALOG_TAG2 = "dialog-todo-item-editor";
    loadTodoItemEditDialog = () => loadBuiltInDialog(DIALOG_TAG2, (probe) => {
      const tap = new Event("click");
      Object.defineProperty(tap, "currentTarget", { value: { value: "" } });
      Object.defineProperty(tap, "composedPath", { value: () => [] });
      probe._openItem(tap);
    });
    showTodoItemEditDialog = (element, detailParams) => {
      fireEvent(element, "show-dialog", {
        dialogTag: DIALOG_TAG2,
        dialogImport: loadTodoItemEditDialog,
        dialogParams: detailParams
      });
    };
  }
});

// frontend/src/panels/lovelace/common/find-entities.ts
var arrayFilter, findEntities;
var init_find_entities = __esm({
  "frontend/src/panels/lovelace/common/find-entities.ts"() {
    init_compute_domain();
    arrayFilter = (array, conditions, maxSize) => {
      if (!maxSize || maxSize > array.length) {
        maxSize = array.length;
      }
      const filteredArray = [];
      for (let i10 = 0; i10 < array.length && filteredArray.length < maxSize; i10++) {
        let meetsConditions = true;
        for (const condition of conditions) {
          if (!condition(array[i10])) {
            meetsConditions = false;
            break;
          }
        }
        if (meetsConditions) {
          filteredArray.push(array[i10]);
        }
      }
      return filteredArray;
    };
    findEntities = (hass, maxEntities, entities, entitiesFallback, includeDomains, entityFilter) => {
      const conditions = [];
      if (includeDomains?.length) {
        conditions.push((eid) => includeDomains.includes(computeDomain(eid)));
      }
      if (entityFilter) {
        conditions.push(
          (eid) => hass.states[eid] && entityFilter(hass.states[eid])
        );
      }
      const entityIds = arrayFilter(entities, conditions, maxEntities);
      if (entityIds.length < maxEntities && entitiesFallback.length) {
        const fallbackEntityIds = findEntities(
          hass,
          maxEntities - entityIds.length,
          entitiesFallback,
          [],
          includeDomains,
          entityFilter
        );
        entityIds.push(...fallbackEntityIds);
      }
      return entityIds;
    };
  }
});

// src/shims/hui-warning.ts
var createEntityNotFoundWarning;
var init_hui_warning = __esm({
  "src/shims/hui-warning.ts"() {
    init_dist2();
    createEntityNotFoundWarning = (localize, config) => config.state !== STATE_NOT_RUNNING ? localize("ui.card.common.entity_not_found") : localize("ui.panel.lovelace.warning.starting");
  }
});

// ../frontend/node_modules/.pnpm/superstruct@2.0.2/node_modules/superstruct/dist/index.mjs
function isIterable(x3) {
  return isObject(x3) && typeof x3[Symbol.iterator] === "function";
}
function isObject(x3) {
  return typeof x3 === "object" && x3 != null;
}
function isNonArrayObject(x3) {
  return isObject(x3) && !Array.isArray(x3);
}
function print(value) {
  if (typeof value === "symbol") {
    return value.toString();
  }
  return typeof value === "string" ? JSON.stringify(value) : `${value}`;
}
function shiftIterator(input) {
  const { done, value } = input.next();
  return done ? void 0 : value;
}
function toFailure(result, context, struct, value) {
  if (result === true) {
    return;
  } else if (result === false) {
    result = {};
  } else if (typeof result === "string") {
    result = { message: result };
  }
  const { path, branch } = context;
  const { type: type2 } = struct;
  const { refinement, message = `Expected a value of type \`${type2}\`${refinement ? ` with refinement \`${refinement}\`` : ""}, but received: \`${print(value)}\`` } = result;
  return {
    value,
    type: type2,
    refinement,
    key: path[path.length - 1],
    path,
    branch,
    ...result,
    message
  };
}
function* toFailures(result, context, struct, value) {
  if (!isIterable(result)) {
    result = [result];
  }
  for (const r11 of result) {
    const failure = toFailure(r11, context, struct, value);
    if (failure) {
      yield failure;
    }
  }
}
function* run(value, struct, options = {}) {
  const { path = [], branch = [value], coerce = false, mask: mask2 = false } = options;
  const ctx = { path, branch, mask: mask2 };
  if (coerce) {
    value = struct.coercer(value, ctx);
  }
  let status = "valid";
  for (const failure of struct.validator(value, ctx)) {
    failure.explanation = options.message;
    status = "not_valid";
    yield [failure, void 0];
  }
  for (let [k5, v4, s9] of struct.entries(value, ctx)) {
    const ts = run(v4, s9, {
      path: k5 === void 0 ? path : [...path, k5],
      branch: k5 === void 0 ? branch : [...branch, v4],
      coerce,
      mask: mask2,
      message: options.message
    });
    for (const t8 of ts) {
      if (t8[0]) {
        status = t8[0].refinement != null ? "not_refined" : "not_valid";
        yield [t8[0], void 0];
      } else if (coerce) {
        v4 = t8[1];
        if (k5 === void 0) {
          value = v4;
        } else if (value instanceof Map) {
          value.set(k5, v4);
        } else if (value instanceof Set) {
          value.add(v4);
        } else if (isObject(value)) {
          if (v4 !== void 0 || k5 in value)
            value[k5] = v4;
        }
      }
    }
  }
  if (status !== "not_valid") {
    for (const failure of struct.refiner(value, ctx)) {
      failure.explanation = options.message;
      status = "not_refined";
      yield [failure, void 0];
    }
  }
  if (status === "valid") {
    yield [void 0, value];
  }
}
function assert(value, struct, message) {
  const result = validate(value, struct, { message });
  if (result[0]) {
    throw result[0];
  }
}
function create(value, struct, message) {
  const result = validate(value, struct, { coerce: true, message });
  if (result[0]) {
    throw result[0];
  } else {
    return result[1];
  }
}
function mask(value, struct, message) {
  const result = validate(value, struct, { coerce: true, mask: true, message });
  if (result[0]) {
    throw result[0];
  } else {
    return result[1];
  }
}
function is2(value, struct) {
  const result = validate(value, struct);
  return !result[0];
}
function validate(value, struct, options = {}) {
  const tuples = run(value, struct, options);
  const tuple = shiftIterator(tuples);
  if (tuple[0]) {
    const error = new StructError(tuple[0], function* () {
      for (const t8 of tuples) {
        if (t8[0]) {
          yield t8[0];
        }
      }
    });
    return [error, void 0];
  } else {
    const v4 = tuple[1];
    return [void 0, v4];
  }
}
function assign(...Structs) {
  const isType = Structs[0].type === "type";
  const schemas = Structs.map((s9) => s9.schema);
  const schema = Object.assign({}, ...schemas);
  return isType ? type(schema) : object(schema);
}
function define(name, validator) {
  return new Struct({ type: name, schema: null, validator });
}
function any() {
  return define("any", () => true);
}
function boolean() {
  return define("boolean", (value) => {
    return typeof value === "boolean";
  });
}
function never() {
  return define("never", () => false);
}
function object(schema) {
  const knowns = schema ? Object.keys(schema) : [];
  const Never = never();
  return new Struct({
    type: "object",
    schema: schema ? schema : null,
    *entries(value) {
      if (schema && isObject(value)) {
        const unknowns = new Set(Object.keys(value));
        for (const key of knowns) {
          unknowns.delete(key);
          yield [key, value[key], schema[key]];
        }
        for (const key of unknowns) {
          yield [key, value[key], Never];
        }
      }
    },
    validator(value) {
      return isNonArrayObject(value) || `Expected an object, but received: ${print(value)}`;
    },
    coercer(value, ctx) {
      if (!isNonArrayObject(value)) {
        return value;
      }
      const coerced = { ...value };
      if (ctx.mask && schema) {
        for (const key in coerced) {
          if (schema[key] === void 0) {
            delete coerced[key];
          }
        }
      }
      return coerced;
    }
  });
}
function optional(struct) {
  return new Struct({
    ...struct,
    validator: (value, ctx) => value === void 0 || struct.validator(value, ctx),
    refiner: (value, ctx) => value === void 0 || struct.refiner(value, ctx)
  });
}
function string() {
  return define("string", (value) => {
    return typeof value === "string" || `Expected a string, but received: ${print(value)}`;
  });
}
function type(schema) {
  const keys = Object.keys(schema);
  return new Struct({
    type: "type",
    schema,
    *entries(value) {
      if (isObject(value)) {
        for (const k5 of keys) {
          yield [k5, value[k5], schema[k5]];
        }
      }
    },
    validator(value) {
      return isNonArrayObject(value) || `Expected an object, but received: ${print(value)}`;
    },
    coercer(value) {
      return isNonArrayObject(value) ? { ...value } : value;
    }
  });
}
var StructError, Struct;
var init_dist3 = __esm({
  "../frontend/node_modules/.pnpm/superstruct@2.0.2/node_modules/superstruct/dist/index.mjs"() {
    StructError = class extends TypeError {
      constructor(failure, failures) {
        let cached;
        const { message, explanation, ...rest } = failure;
        const { path } = failure;
        const msg = path.length === 0 ? message : `At path: ${path.join(".")} -- ${message}`;
        super(explanation ?? msg);
        if (explanation != null)
          this.cause = msg;
        Object.assign(this, rest);
        this.name = this.constructor.name;
        this.failures = () => {
          return cached ?? (cached = [failure, ...failures()]);
        };
      }
    };
    Struct = class {
      constructor(props) {
        const { type: type2, schema, validator, refiner, coercer = (value) => value, entries = function* () {
        } } = props;
        this.type = type2;
        this.schema = schema;
        this.entries = entries;
        this.coercer = coercer;
        if (validator) {
          this.validator = (value, context) => {
            const result = validator(value, context);
            return toFailures(result, context, this, value);
          };
        } else {
          this.validator = () => [];
        }
        if (refiner) {
          this.refiner = (value, context) => {
            const result = refiner(value, context);
            return toFailures(result, context, this, value);
          };
        } else {
          this.refiner = () => [];
        }
      }
      /**
       * Assert that a value passes the struct's validation, throwing if it doesn't.
       */
      assert(value, message) {
        return assert(value, this, message);
      }
      /**
       * Create a value with the struct's coercion logic, then validate it.
       */
      create(value, message) {
        return create(value, this, message);
      }
      /**
       * Check if a value passes the struct's validation.
       */
      is(value) {
        return is2(value, this);
      }
      /**
       * Mask a value, coercing and validating it, but returning only the subset of
       * properties defined by the struct's schema. Masking applies recursively to
       * props of `object` structs only.
       */
      mask(value, message) {
        return mask(value, this, message);
      }
      /**
       * Validate a value with the struct's validation logic, returning a tuple
       * representing the result.
       *
       * You may optionally pass `true` for the `coerce` argument to coerce
       * the value before attempting to validate it. If you do, the result will
       * contain the coerced result when successful. Also, `mask` will turn on
       * masking of the unknown `object` props recursively if passed.
       */
      validate(value, options = {}) {
        return validate(value, this, options);
      }
    };
  }
});

// frontend/src/common/config/is_component_loaded.ts
var isComponentLoaded;
var init_is_component_loaded = __esm({
  "frontend/src/common/config/is_component_loaded.ts"() {
    isComponentLoaded = (hassConfig, component) => hassConfig && hassConfig.components.includes(component);
  }
});

// stc-empty:components/ha-alert
var init_ha_alert = __esm({
  "stc-empty:components/ha-alert"() {
  }
});

// stc-empty:components/ha-form/ha-form
var init_ha_form = __esm({
  "stc-empty:components/ha-form/ha-form"() {
  }
});

// frontend/src/panels/lovelace/editor/structs/base-card-struct.ts
var baseLovelaceCardConfig;
var init_base_card_struct = __esm({
  "frontend/src/panels/lovelace/editor/structs/base-card-struct.ts"() {
    init_dist3();
    baseLovelaceCardConfig = object({
      type: string(),
      view_layout: any(),
      layout_options: any(),
      grid_options: any(),
      visibility: any(),
      disabled: optional(boolean())
    });
  }
});

// frontend/src/panels/lovelace/editor/config-elements/config-elements-style.ts
var configElementStyle;
var init_config_elements_style = __esm({
  "frontend/src/panels/lovelace/editor/config-elements/config-elements-style.ts"() {
    init_lit();
    configElementStyle = i5`
  .card-config {
    /* Cancels overlapping Margins for HAForm + Card Config options */
    overflow: auto;
  }
  ha-switch {
    padding: 16px 6px;
  }
  .side-by-side {
    display: flex;
    align-items: flex-end;
  }
  .side-by-side > * {
    flex: 1;
    padding-right: 8px;
    padding-inline-end: 8px;
    padding-inline-start: initial;
  }
  .side-by-side > *:last-child {
    flex: 1;
    padding-right: 0;
    padding-inline-end: 0;
    padding-inline-start: initial;
  }
  .suffix {
    margin: 0 8px;
  }
  hui-action-editor,
  ha-select,
  ha-input,
  ha-icon-picker {
    margin-top: 8px;
    display: block;
  }
  ha-expansion-panel {
    display: block;
    --expansion-panel-content-padding: 0;
    border-radius: var(--ha-border-radius-md);
    --ha-card-border-radius: var(--ha-border-radius-md);
  }
  ha-expansion-panel .content {
    padding: 12px;
  }
  ha-expansion-panel > *[slot="header"] {
    margin: 0;
    font-size: inherit;
    font-weight: inherit;
  }
  ha-expansion-panel ha-svg-icon {
    color: var(--secondary-text-color);
  }
`;
  }
});

// frontend/src/panels/lovelace/editor/config-elements/hui-todo-list-editor.ts
var hui_todo_list_editor_exports = {};
__export(hui_todo_list_editor_exports, {
  HuiTodoListEditor: () => HuiTodoListEditor
});
var ITEM_TAP_ACTIONS, cardConfigStruct, HuiTodoListEditor;
var init_hui_todo_list_editor = __esm({
  "frontend/src/panels/lovelace/editor/config-elements/hui-todo-list-editor.ts"() {
    init_lit();
    init_decorators();
    init_memoize_one_esm();
    init_dist3();
    init_mdi();
    init_hui_todo_list_card();
    init_is_component_loaded();
    init_fire_event();
    init_ha_alert();
    init_ha_form();
    init_base_card_struct();
    init_config_elements_style();
    init_todo();
    init_supports_feature();
    ITEM_TAP_ACTIONS = [ITEM_TAP_ACTION_EDIT, ITEM_TAP_ACTION_TOGGLE];
    cardConfigStruct = assign(
      baseLovelaceCardConfig,
      object({
        title: optional(string()),
        theme: optional(string()),
        entity: optional(string()),
        hide_completed: optional(boolean()),
        hide_create: optional(boolean()),
        hide_section_headers: optional(boolean()),
        display_order: optional(string()),
        item_tap_action: optional(string()),
        swipe_actions: optional(boolean()),
        due_date_period: optional(object())
      })
    );
    HuiTodoListEditor = class extends i7 {
      constructor() {
        super(...arguments);
        this._schema = memoizeOne(
          (localize, supportsManualSort) => [
            { name: "title", selector: { text: {} } },
            {
              name: "entity",
              selector: {
                entity: { domain: "todo" }
              }
            },
            { name: "theme", selector: { theme: {} } },
            { name: "hide_completed", selector: { boolean: {} } },
            { name: "hide_create", selector: { boolean: {} } },
            { name: "hide_section_headers", selector: { boolean: {} } },
            {
              name: "display_order",
              selector: {
                select: {
                  options: Object.values(TodoSortMode).map((sort2) => ({
                    value: sort2,
                    label: localize(
                      `ui.panel.lovelace.editor.card.todo-list.sort_modes.${sort2 === "none" /* NONE */ && supportsManualSort ? "manual" : sort2}`
                    )
                  }))
                }
              }
            },
            {
              name: "due_date_period",
              selector: {
                period: {
                  options: [
                    "today",
                    "tomorrow",
                    "this_week",
                    "next_week",
                    "this_month",
                    "next_month",
                    "next_7d",
                    "next_30d",
                    "none"
                  ]
                }
              }
            },
            {
              name: "interactions",
              type: "expandable",
              flatten: true,
              iconPath: mdiGestureTap,
              schema: [
                {
                  name: "item_tap_action",
                  required: true,
                  selector: {
                    select: {
                      mode: "dropdown",
                      options: Object.values(ITEM_TAP_ACTIONS).map((action) => ({
                        value: action,
                        label: localize(
                          `ui.panel.lovelace.editor.card.todo-list.actions.${action}`
                        )
                      }))
                    }
                  }
                },
                { name: "swipe_actions", selector: { boolean: {} } }
              ]
            }
          ]
        );
        this._data = memoizeOne((config) => ({
          display_order: "none",
          item_tap_action: "edit",
          ...config
        }));
        this._computeLabelCallback = (schema) => {
          switch (schema.name) {
            case "theme":
              return `${this.hass.localize(
                "ui.panel.lovelace.editor.card.generic.theme"
              )} (${this.hass.localize(
                "ui.panel.lovelace.editor.card.config.optional"
              )})`;
            case "hide_completed":
            case "hide_create":
            case "hide_section_headers":
            case "display_order":
            case "item_tap_action":
            case "swipe_actions":
            case "due_date_period":
              return this.hass.localize(
                `ui.panel.lovelace.editor.card.todo-list.${schema.name}`
              );
            default:
              return this.hass.localize(
                `ui.panel.lovelace.editor.card.generic.${schema.name}`
              );
          }
        };
        this._computeHelperCallback = (schema) => {
          switch (schema.name) {
            case "hide_section_headers":
            case "due_date_period":
            case "swipe_actions":
              return this.hass.localize(
                `ui.panel.lovelace.editor.card.todo-list.${schema.name}_helper`
              );
            default:
              return void 0;
          }
        };
      }
      setConfig(config) {
        assert(config, cardConfigStruct);
        this._config = config;
      }
      render() {
        if (!this.hass || !this._config) {
          return A;
        }
        return b`
        ${!isComponentLoaded(this.hass.config, "todo") ? b`
                <ha-alert alert-type="error">
                  ${this.hass.localize(
          "ui.panel.lovelace.editor.card.shopping-list.integration_not_loaded"
        )}
                </ha-alert>
              ` : ""}
        <ha-form
          .hass=${this.hass}
          .data=${this._data(this._config)}
          .schema=${this._schema(this.hass.localize, this._todoListSupportsFeature(8 /* MOVE_TODO_ITEM */))}
          .computeLabel=${this._computeLabelCallback}
          .computeHelper=${this._computeHelperCallback}
          @value-changed=${this._valueChanged}
        ></ha-form>
      </div>
    `;
      }
      _valueChanged(ev) {
        const config = { ...ev.detail.value };
        if (config.item_tap_action === ITEM_TAP_ACTION_EDIT) {
          delete config.item_tap_action;
        }
        fireEvent(this, "config-changed", { config });
      }
      _todoListSupportsFeature(feature) {
        const entityStateObj = this._config?.entity ? this.hass.states[this._config?.entity] : void 0;
        return !!entityStateObj && supportsFeature(entityStateObj, feature);
      }
      static get styles() {
        return configElementStyle;
      }
    };
    __decorateClass([
      n6({ attribute: false })
    ], HuiTodoListEditor.prototype, "hass", 2);
    __decorateClass([
      r9()
    ], HuiTodoListEditor.prototype, "_config", 2);
  }
});

// frontend/src/panels/lovelace/cards/hui-todo-list-card.ts
var ITEM_TAP_ACTION_EDIT, ITEM_TAP_ACTION_TOGGLE, SWIPE_START_THRESHOLD, SWIPE_MIN_TRIGGER_DISTANCE, SWIPE_TRIGGER_RATIO, SWIPE_EDGE_ZONE, REORDER_HOLD_DURATION, REORDER_OPTIONS, SWIPE_RELEASE_DURATION, ITEM_MOVE_DURATION, ITEM_TOGGLE_DURATION, CURVED_MOVE_STEPS, curvedMoveFrames, SWIPE_ACTION_ICONS, HuiTodoListCard;
var init_hui_todo_list_card = __esm({
  "frontend/src/panels/lovelace/cards/hui-todo-list-card.ts"() {
    init_mdi();
    init_date_fns();
    init_motion();
    init_lit();
    init_decorators();
    init_class_map2();
    init_repeat2();
    init_style_map2();
    init_memoize_one_esm();
    init_calc_date();
    init_first_weekday();
    init_consume2();
    init_consume_context_entry();
    init_transform();
    init_apply_themes_on_element();
    init_stop_propagation();
    init_supports_feature();
    init_compare();
    init_ha_card();
    init_ha_checkbox();
    init_ha_dropdown();
    init_ha_dropdown_item();
    init_ha_icon_button();
    init_ha_markdown_element();
    init_ha_relative_time();
    init_ha_sortable();
    init_ha_svg_icon();
    init_ha_list_item_option();
    init_ha_list_selectable();
    init_ha_input();
    init_context2();
    init_entity();
    init_todo();
    init_show_dialog_box();
    init_show_dialog_todo_item_editor();
    init_find_entities();
    init_hui_warning();
    ITEM_TAP_ACTION_EDIT = "edit";
    ITEM_TAP_ACTION_TOGGLE = "toggle";
    SWIPE_START_THRESHOLD = 10;
    SWIPE_MIN_TRIGGER_DISTANCE = 72;
    SWIPE_TRIGGER_RATIO = 0.3;
    SWIPE_EDGE_ZONE = 24;
    REORDER_HOLD_DURATION = 1e3;
    REORDER_OPTIONS = {
      delay: REORDER_HOLD_DURATION,
      delayOnTouchOnly: false,
      touchStartThreshold: SWIPE_START_THRESHOLD,
      // Native mouse dragging does not reliably cross the list item's shadow root.
      forceFallback: true,
      supportPointer: false,
      filter: "ha-checkbox, ha-icon-button, a, button, input",
      preventOnFilter: false,
      onMove: ({ related }) => related.classList.contains("draggable")
    };
    SWIPE_RELEASE_DURATION = 150;
    ITEM_MOVE_DURATION = 250;
    ITEM_TOGGLE_DURATION = 340;
    CURVED_MOVE_STEPS = 24;
    curvedMoveFrames = ({ frames, animatingProperties, element }, startX) => {
      if (!frames?.some((frame) => frame.zIndex !== void 0)) {
        return frames;
      }
      const { transform: _transform, ...base } = frames[0];
      const startY = Number(animatingProperties?.top ?? 0);
      const itemWidth = element.clientWidth;
      return Array.from({ length: CURVED_MOVE_STEPS + 1 }, (_2, i10) => {
        const t8 = i10 / CURVED_MOVE_STEPS;
        const position = startX === void 0 ? getTodoToggleAnimationPosition(t8, itemWidth, startY) : {
          x: startX * (1 - t8 * t8),
          y: startY * (1 - t8) * (1 - t8)
        };
        return {
          ...base,
          opacity: 1,
          transform: `translate(${position.x}px, ${position.y}px)`
        };
      });
    };
    SWIPE_ACTION_ICONS = {
      complete: mdiCheck,
      uncomplete: mdiCheckboxBlankOutline,
      delete: mdiDelete
    };
    HuiTodoListCard = class extends i7 {
      constructor() {
        super(...arguments);
        this._reducedMotion = false;
        this._reordering = false;
        // An item is being dragged after holding it
        this._dragging = false;
        // Read on every measurement, unlike the per-render `disabled` option, so the
        // move animation is already active in the update that ends a swipe
        this._moveAnimation = new t4(this, {
          defaultOptions: {
            keyframeOptions: {
              duration: ITEM_MOVE_DURATION,
              easing: "ease-in-out"
            }
          }
        });
        this._suppressNextTap = false;
        // Status changes that still wait for their move; item updates are held back
        this._pendingMoves = /* @__PURE__ */ new Map();
        this._movedItemFrames = (animation) => curvedMoveFrames(animation, this._movedItemOffset);
        this._getUncheckedAndItemsWithoutStatus = memoizeOne(
          (items, sort2, due_date_period, _memoTime) => items ? this._sortItems(
            this._filterItems(
              items,
              [null, "needs_action" /* NeedsAction */],
              due_date_period
            ),
            sort2
          ) : []
        );
        this._getCheckedItems = memoizeOne(
          (items, sort2, due_date_period, _memoTime) => items ? this._sortItems(
            this._filterItems(
              items,
              ["completed" /* Completed */],
              due_date_period
            ),
            sort2
          ) : []
        );
        this._getUncheckedItems = memoizeOne(
          (items, sort2, due_date_period, _memoTime) => items ? this._sortItems(
            this._filterItems(
              items,
              ["needs_action" /* NeedsAction */],
              due_date_period
            ),
            sort2
          ) : []
        );
        this._getItemsWithoutStatus = memoizeOne(
          (items, sort2, due_date_period, _memoTime) => items ? this._sortItems(
            this._filterItems(items, [null], due_date_period),
            sort2
          ) : []
        );
        this._getDuplicateItems = memoizeOne(
          (items, language) => items ? findDuplicateTodoItems(items, language) : []
        );
      }
      static async getConfigElement() {
        await Promise.resolve().then(() => (init_hui_todo_list_editor(), hui_todo_list_editor_exports));
        return document.createElement("hui-todo-list-card-editor");
      }
      static getStubConfig(hass, entities, entitiesFallback) {
        const includeDomains = ["todo"];
        const maxEntities = 1;
        const foundEntities = findEntities(
          hass,
          maxEntities,
          entities,
          entitiesFallback,
          includeDomains
        );
        return { type: "todo-list", entity: foundEntities[0] || "" };
      }
      connectedCallback() {
        super.connectedCallback();
        if (this.hasUpdated) {
          this._subscribeItems();
        }
        this._setRefreshTimer();
      }
      disconnectedCallback() {
        super.disconnectedCallback();
        this._unsubItems?.then((unsub) => unsub());
        this._unsubItems = void 0;
        this._clearRefreshTimer();
        this._dragging = false;
        this._resetSwipe();
        this._suppressNextTap = false;
        clearTimeout(this._swipeReleaseTimeout);
        this._swipeIndicator = void 0;
      }
      getCardSize() {
        return (this._config ? this._config.title ? 2 : 0 : 0) + 3;
      }
      setConfig(config) {
        this.checkConfig(config);
        this._config = config;
        this._entityId = config.entity;
      }
      checkConfig(config) {
        if (!config.entity || config.entity.split(".")[0] !== "todo") {
          throw new Error("Specify an entity from within the todo domain");
        }
      }
      getEntityId() {
        return void 0;
      }
      _sortItems(items, sort2) {
        if (sort2 === "alpha_asc" /* ALPHA_ASC */ || sort2 === "alpha_desc" /* ALPHA_DESC */) {
          const sortOrder = sort2 === "alpha_asc" /* ALPHA_ASC */ ? 1 : -1;
          return items.sort(
            (a4, b4) => sortOrder * caseInsensitiveStringCompare(
              a4.summary,
              b4.summary,
              this._i18n?.locale.language
            )
          );
        }
        if (sort2 === "duedate_asc" /* DUEDATE_ASC */ || sort2 === "duedate_desc" /* DUEDATE_DESC */) {
          const sortOrder = sort2 === "duedate_asc" /* DUEDATE_ASC */ ? 1 : -1;
          return items.sort((a4, b4) => {
            const aDue = this._getDueDate(a4) ?? Infinity;
            const bDue = this._getDueDate(b4) ?? Infinity;
            if (aDue === bDue) {
              return 0;
            }
            return aDue < bDue ? -sortOrder : sortOrder;
          });
        }
        return items;
      }
      _filterItems(items, status, period) {
        const endDate = period && period.calendar && period.calendar.period ? this._addPeriod(/* @__PURE__ */ new Date(), period.calendar) : void 0;
        return items.filter((item) => {
          if (!status.includes(item.status || null)) {
            return false;
          }
          if (!endDate) {
            return true;
          }
          const dueDate = this._getDueDate(item);
          return dueDate && dueDate <= endDate;
        });
      }
      _addPeriod(date, calendar) {
        const locale = this._i18n.locale;
        const config = this._hassConfig;
        const offset = calendar.offset || 0;
        switch (calendar.period) {
          case "day":
            return addDays(calcDate(date, endOfDay, locale, config), offset);
          case "week": {
            const weekStartsOn = firstWeekdayIndex(locale);
            return addWeeks(
              calcDate(date, endOfWeek, locale, config, {
                weekStartsOn
              }),
              offset
            );
          }
          case "month":
            return addMonths(calcDate(date, endOfMonth, locale, config), offset);
          case "year":
            return addYears(calcDate(date, endOfYear, locale, config), offset);
          default:
            return void 0;
        }
      }
      _setRefreshTimer() {
        this._clearRefreshTimer();
        if (!this._i18n || !this._hassConfig) {
          return;
        }
        const nowDate = /* @__PURE__ */ new Date();
        const now = nowDate.getTime();
        let refreshAt = calcDate(
          nowDate,
          endOfDay,
          this._i18n.locale,
          this._hassConfig
        ).getTime();
        const browserMidnight = endOfDay(nowDate).getTime();
        if (browserMidnight < refreshAt) {
          refreshAt = browserMidnight;
        }
        for (const item of this._items ?? []) {
          const due = this._getDueDate(item)?.getTime();
          if (due !== void 0 && due > now && due < refreshAt) {
            refreshAt = due;
          }
        }
        this._refreshTimer = window.setTimeout(
          () => {
            this._refreshTimer = void 0;
            this.requestUpdate();
          },
          refreshAt - now + 1e3
        );
      }
      _clearRefreshTimer() {
        if (this._refreshTimer === void 0) {
          return;
        }
        window.clearTimeout(this._refreshTimer);
        this._refreshTimer = void 0;
      }
      willUpdate(changedProperties) {
        if (this._reordering && this._config?.swipe_actions) {
          this._reordering = false;
          this._resetSwipe();
        }
        if (changedProperties.has("_config")) {
          const oldConfig = changedProperties.get("_config");
          if (Boolean(oldConfig?.swipe_actions) !== Boolean(this._config?.swipe_actions)) {
            this._dragging = false;
            this._suppressNextTap = false;
            this._resetSwipe();
          }
        }
        if (!this.hasUpdated) {
          if (!this._entityId) {
            this._entityId = this.getEntityId();
          }
          this._subscribeItems();
        } else if (changedProperties.has("_entityId") || !this._items) {
          this._items = void 0;
          this._subscribeItems();
        }
        if (!this._refreshTimer || changedProperties.has("_items")) {
          this._setRefreshTimer();
        }
      }
      updated(changedProps) {
        super.updated(changedProps);
        this._movedItemId = void 0;
        if (!this._config || !this._themes) {
          return;
        }
        const oldConfig = changedProps.get("_config");
        if (changedProps.has("_themes") || changedProps.has("_config") && oldConfig?.theme !== this._config.theme) {
          applyThemesOnElement(this, this._themes, this._config.theme);
        }
      }
      render() {
        if (!this._config || !this._i18n || !this._entityId) {
          return A;
        }
        const stateObj = this._stateObj;
        if (!stateObj) {
          return b`
        <hui-warning>
          ${createEntityNotFoundWarning(this._i18n.localize, this._hassConfig)}
        </hui-warning>
      `;
        }
        const unavailable = stateObj.state === UNAVAILABLE || stateObj.state === UNKNOWN;
        const memoTime = this._config.due_date_period ? calcDate(
          /* @__PURE__ */ new Date(),
          endOfDay,
          this._i18n.locale,
          this._hassConfig
        ).getTime() : 0;
        const checkedItems = this._getCheckedItems(
          this._items,
          this._config.display_order,
          this._config.due_date_period,
          memoTime
        );
        const uncheckedItems = this._getUncheckedItems(
          this._items,
          this._config.display_order,
          this._config.due_date_period,
          memoTime
        );
        const itemsWithoutStatus = this._getItemsWithoutStatus(
          this._items,
          this._config.display_order,
          this._config.due_date_period,
          memoTime
        );
        const reorderableItems = this._reordering ? this._getUncheckedAndItemsWithoutStatus(
          this._items,
          this._config.display_order,
          this._config.due_date_period,
          memoTime
        ) : void 0;
        const holdToReorder = Boolean(this._config.swipe_actions);
        return b`
      <ha-card
        .header=${this._config.title}
        class=${e8({
          "has-header": "title" in this._config
        })}
      >
        ${!this._config.hide_create && this._todoListSupportsFeature(1 /* CREATE_TODO_ITEM */) ? b`
                <div class="addRow">
                  <ha-input
                    .placeholder=${this._i18n.localize(
          "ui.panel.lovelace.cards.todo-list.add_item"
        )}
                    enterkeyhint="done"
                    @keydown=${this._addKeyPress}
                    .disabled=${unavailable}
                  >
                    <ha-icon-button
                      slot="end"
                      class="addButton"
                      .path=${mdiPlus}
                      .label=${this._i18n.localize(
          "ui.panel.lovelace.cards.todo-list.add_item"
        )}
                      .disabled=${unavailable}
                      @click=${this._addItem}
                    >
                    </ha-icon-button>
                  </ha-input>
                </div>
              ` : A}
        <swipe-todo-sortable
          class=${holdToReorder ? "hold-to-reorder" : ""}
          .handleSelector=${holdToReorder ? void 0 : "ha-svg-icon"}
          draggable-selector=".draggable"
          .disabled=${holdToReorder ? this._reordering || !this._canReorder(unavailable) : !this._reordering}
          .options=${holdToReorder ? REORDER_OPTIONS : void 0}
          @item-moved=${this._itemMoved}
          @item-chosen=${this._dragStart}
          @item-unchosen=${this._dragEnd}
        >
          <ha-list-selectable
            wrap-focus
            multi
            controlled
            aria-label=${this._config.title || this._formatters.formatEntityName(stateObj)}
          >
            ${!this._items ? A : !uncheckedItems.length && !itemsWithoutStatus.length ? b`<p class="empty">
                      ${this._i18n.localize(
          "ui.panel.lovelace.cards.todo-list.no_unchecked_items"
        )}
                    </p>` : this._reordering ? b`<div class="header" role="separator">
                          <h2>
                            ${this._i18n.localize(
          "ui.panel.lovelace.cards.todo-list.reorder_items"
        )}
                          </h2>
                          ${this._renderMenu(this._config, unavailable)}
                        </div>
                        ${this._renderItems(reorderableItems ?? [], unavailable)}` : A}
            ${!this._reordering && uncheckedItems.length ? b`
                    ${!this._config.hide_section_headers ? b`<div class="header">
                            <h2>
                              ${this._i18n.localize(
          "ui.panel.lovelace.cards.todo-list.unchecked_items"
        )}
                            </h2>
                            ${this._renderMenu(this._config, unavailable)}
                          </div>` : A}
                    ${this._renderItems(uncheckedItems, unavailable)}
                  ` : A}
            ${!this._reordering && itemsWithoutStatus.length ? b`
                    <div ${this._animateSection("no-status-header")}>
                      ${uncheckedItems.length ? b`<div class="divider" role="separator"></div>` : A}
                      <div class="header" role="separator">
                        <h2>
                          ${this._i18n.localize(
          "ui.panel.lovelace.cards.todo-list.no_status_items"
        )}
                        </h2>
                        ${!uncheckedItems.length ? this._renderMenu(this._config, unavailable) : A}
                      </div>
                    </div>
                    ${this._renderItems(itemsWithoutStatus, unavailable)}
                  ` : A}
            ${!this._config.hide_completed && checkedItems.length ? b`
                    <div ${this._animateSection("checked-header")}>
                      <div class="divider" role="separator"></div>
                      ${!this._config.hide_section_headers ? b`<div class="header">
                              <h2>
                                ${this._i18n.localize(
          "ui.panel.lovelace.cards.todo-list.checked_items"
        )}
                              </h2>
                              ${this._todoListSupportsFeature(
          2 /* DELETE_TODO_ITEM */
        ) ? b`<ha-dropdown
                                      @wa-select=${this._handleCompletedMenuSelect}
                                      placement="bottom-end"
                                    >
                                      <ha-icon-button
                                        slot="trigger"
                                        .path=${mdiDotsVertical}
                                        .label=${this._i18n.localize(
          "ui.common.menu"
        )}
                                      ></ha-icon-button>
                                      <ha-dropdown-item
                                        value="clear"
                                        variant="danger"
                                      >
                                        ${this._i18n.localize(
          "ui.panel.lovelace.cards.todo-list.clear_items"
        )}
                                        <ha-svg-icon
                                          slot="icon"
                                          .path=${mdiDeleteSweep}
                                        >
                                        </ha-svg-icon>
                                      </ha-dropdown-item>
                                    </ha-dropdown>` : A}
                            </div>` : A}
                    </div>
                    ${this._renderItems(checkedItems, unavailable)}
                  ` : A}
          </ha-list-selectable>
        </swipe-todo-sortable>
        ${this._renderSwipeIndicator()}
      </ha-card>
    `;
      }
      _renderMenu(config, unavailable) {
        const showReorder = !config.swipe_actions && (!config.display_order || config.display_order === "none" /* NONE */) && this._todoListSupportsFeature(8 /* MOVE_TODO_ITEM */);
        const showDeleteDuplicates = Boolean(config.swipe_actions) && !this._reordering && this._todoListSupportsFeature(2 /* DELETE_TODO_ITEM */);
        if (!showReorder && !showDeleteDuplicates) {
          return A;
        }
        return b`<ha-dropdown
      @wa-select=${this._handlePrimaryMenuSelect}
      placement="bottom-end"
    >
      <ha-icon-button
        slot="trigger"
        .path=${mdiDotsVertical}
        .label=${this._i18n.localize("ui.common.menu")}
      ></ha-icon-button>
      ${showReorder ? b`<ha-dropdown-item value="reorder">
              ${this._i18n.localize(
          this._reordering ? "ui.panel.lovelace.cards.todo-list.exit_reorder_items" : "ui.panel.lovelace.cards.todo-list.reorder_items"
        )}
              <ha-svg-icon slot="icon" .path=${mdiSort}> </ha-svg-icon>
            </ha-dropdown-item>` : A}
      ${showDeleteDuplicates ? b`<ha-dropdown-item
              value="delete_duplicates"
              variant="danger"
              .disabled=${unavailable || !this._getDuplicateItems(
          this._items,
          this._i18n.locale.language
        ).length}
            >
              ${this._i18n.localize(
          "ui.panel.lovelace.cards.todo-list.delete_duplicates"
        )}
              <ha-svg-icon slot="icon" .path=${mdiContentDuplicate}>
              </ha-svg-icon>
            </ha-dropdown-item>` : A}
    </ha-dropdown>`;
      }
      _renderSwipeIndicator() {
        const indicator = this._swipeIndicator;
        if (!indicator) {
          return A;
        }
        const label = indicator.action === "delete" ? this._i18n.localize("ui.common.delete") : this._i18n.localize(
          indicator.action === "complete" ? "ui.panel.lovelace.cards.todo-list.swipe_complete" : "ui.panel.lovelace.cards.todo-list.swipe_reactivate"
        );
        return b`<div
      class=${e8({
          "swipe-indicator": true,
          [indicator.action]: true,
          [indicator.side]: true,
          armed: indicator.armed,
          releasing: Boolean(indicator.releasing)
        })}
      style=${o9({
          top: `${indicator.top}px`,
          height: `${indicator.height}px`
        })}
      aria-hidden="true"
    >
      <div class="swipe-pill">
        <ha-svg-icon
          .path=${SWIPE_ACTION_ICONS[indicator.action]}
        ></ha-svg-icon>
        <span>${label}</span>
      </div>
    </div>`;
      }
      _getDueDate(item) {
        return item.due ? item.due.includes("T") ? new Date(item.due) : endOfDay(/* @__PURE__ */ new Date(`${item.due}T00:00:00`)) : void 0;
      }
      // Section headers glide along with the items around them
      _animateSection(id) {
        return F({
          id,
          skipInitial: true,
          in: v3,
          disabled: !this._config.swipe_actions || this._reducedMotion
        });
      }
      _renderItems(items, unavailable = false) {
        return b`
      ${c6(
          items,
          (item) => item.uid,
          (item) => {
            const showDelete = this._todoListSupportsFeature(
              2 /* DELETE_TODO_ITEM */
            ) && !this._todoListSupportsFeature(
              4 /* UPDATE_TODO_ITEM */
            );
            const showReorder = item.status !== "completed" /* Completed */ && this._reordering;
            const swipeable = this._swipeEnabled(unavailable);
            const due = this._getDueDate(item);
            const today = due && !item.due.includes("T") && isSameDay(/* @__PURE__ */ new Date(), due);
            const isMovedItem = item.uid === this._movedItemId;
            return b`
            <ha-list-item-option
              ${F({
              id: item.uid,
              // Glide over from the other section when an action changed the
              // status; the library keeps such an item above the others
              inId: isMovedItem ? item.uid : void 0,
              skipInitial: true,
              in: v3,
              onFrames: this._movedItemFrames,
              keyframeOptions: isMovedItem && this._movedItemOffset === void 0 ? { duration: ITEM_TOGGLE_DURATION } : void 0,
              disabled: !this._config.swipe_actions || this._reducedMotion
            })}
              appearance="line"
              .value=${item.uid}
              class="editRow ${e8({
              draggable: item.status !== "completed" /* Completed */ && (this._config.swipe_actions ? this._canReorder(unavailable) : this._reordering),
              completed: item.status === "completed" /* Completed */,
              multiline: Boolean(item.description || item.due),
              swipeable
            })}"
              .selected=${item.status === "completed" /* Completed */}
              .disabled=${unavailable}
              @keydown=${this._handleKeydown}
              @click=${this._itemTap}
              @pointerdown=${swipeable ? this._swipeStart : void 0}
              @pointermove=${swipeable ? this._swipeMove : void 0}
              @pointerup=${swipeable ? this._swipeEnd : void 0}
              @pointercancel=${swipeable ? this._swipeCancel : void 0}
            >
              <ha-checkbox
                slot="start"
                tabindex="-1"
                .value=${item.uid}
                .checked=${item.status === "completed" /* Completed */}
                .indeterminate=${!item.status}
                .disabled=${unavailable || !this._todoListSupportsFeature(
              4 /* UPDATE_TODO_ITEM */
            )}
                .accessibleLabel=${item.summary}
                @click=${stopPropagation}
                @change=${this._completeCheckboxItem}
              ></ha-checkbox>
              <div slot="headline" class="column">
                <span class="summary">${item.summary}</span>
                ${item.description ? b`<ha-markdown-element
                        class="description"
                        .content=${item.description}
                      ></ha-markdown-element>` : A}
                ${due ? b`<div
                        class="due ${due < /* @__PURE__ */ new Date() ? "overdue" : ""}"
                      >
                        <ha-svg-icon .path=${mdiClock}></ha-svg-icon>${today ? this._i18n.localize(
              "ui.panel.lovelace.cards.todo-list.today"
            ) : b`<ha-relative-time
                                capitalize
                                .datetime=${due}
                              ></ha-relative-time>`}
                      </div>` : A}
              </div>
              ${showReorder ? b`
                      <ha-svg-icon
                        .title=${this._i18n.localize(
              "ui.panel.lovelace.cards.todo-list.drag_and_drop"
            )}
                        class="reorderButton handle"
                        .path=${mdiDragHorizontalVariant}
                        slot="end"
                      >
                      </ha-svg-icon>
                    ` : showDelete ? b`<ha-icon-button
                        .label=${this._i18n.localize(
              "ui.panel.lovelace.cards.todo-list.delete_item"
            )}
                        class="deleteItemButton"
                        .path=${mdiDelete}
                        .itemId=${item.uid}
                        slot="end"
                        @click=${this._deleteItem}
                      >
                      </ha-icon-button>` : A}
            </ha-list-item-option>
          `;
          }
        )}
    `;
      }
      _todoListSupportsFeature(feature) {
        const entityStateObj = this._stateObj;
        return !!entityStateObj && supportsFeature(entityStateObj, feature);
      }
      async _subscribeItems() {
        if (this._unsubItems) {
          this._unsubItems.then((unsub) => unsub());
          this._unsubItems = void 0;
        }
        this._deferredItems = void 0;
        if (!this._connection || !this._entityId) {
          return;
        }
        if (!(this._entityId in this._states)) {
          return;
        }
        const entityId = this._entityId;
        this._unsubItems = subscribeItems(this._connection, entityId, (update) => {
          if (this._entityId !== entityId) {
            return;
          }
          if (this._pendingMoves.has(entityId)) {
            this._deferredItems = update.items;
          } else {
            this._items = update.items;
          }
        });
      }
      _getItem(itemId) {
        return this._items?.find((item) => item.uid === itemId);
      }
      _completeCheckboxItem(ev) {
        if (ev.currentTarget.value) {
          this._completeItem(ev.currentTarget.value);
        }
      }
      _handleKeydown(ev) {
        const isCheckbox = ev.composedPath().some(
          (el) => el instanceof HTMLElement && el.localName === "ha-checkbox"
        );
        if (ev.key === " ") {
          if (isCheckbox) {
            ev.stopPropagation();
            return;
          }
          ev.preventDefault();
          ev.stopPropagation();
          this._completeItem(ev.currentTarget.value, true);
          return;
        }
        if (ev.key === "Enter") {
          if (ev.target !== ev.currentTarget) {
            return;
          }
          ev.preventDefault();
          ev.stopPropagation();
          this._itemTap(ev);
        }
      }
      _itemTap(ev) {
        ev.stopPropagation();
        if (this._suppressNextTap) {
          this._suppressNextTap = false;
          return;
        }
        if (!this._config.item_tap_action || this._config.item_tap_action === ITEM_TAP_ACTION_EDIT) {
          this._openItem(ev);
        } else if (this._config.item_tap_action === ITEM_TAP_ACTION_TOGGLE) {
          this._completeItem(ev.currentTarget.value, ev.type === "keydown");
        }
      }
      _openItem(ev) {
        if (ev.composedPath().find(
          (el) => el instanceof Element && ["input", "a", "button"].includes(el.localName)
        )) {
          return;
        }
        const item = this._getItem(ev.currentTarget.value);
        showTodoItemEditDialog(this, {
          entity: this._entityId,
          item
        });
      }
      async _completeItem(itemId, restoreFocus = false) {
        if (!this._todoListSupportsFeature(4 /* UPDATE_TODO_ITEM */)) {
          return;
        }
        let focusedIndex;
        const list = this._list;
        if (restoreFocus && list) {
          focusedIndex = list.getActiveItemIndex();
        }
        const item = this._getItem(itemId);
        if (!item) {
          return;
        }
        this._movedItemId = item.uid;
        this._movedItemOffset = void 0;
        await this._setItemStatus(
          item,
          item.status === "needs_action" /* NeedsAction */ ? "completed" /* Completed */ : "needs_action" /* NeedsAction */,
          Boolean(this._config?.swipe_actions)
        );
        if (focusedIndex !== void 0 && list) {
          await this.updateComplete;
          await list.updateComplete;
          list.focusItemAtIndex(focusedIndex);
        }
      }
      _handleCompletedMenuSelect(ev) {
        if (ev.detail?.item?.value === "clear") {
          this._clearCompletedItems();
        }
      }
      _clearCompletedItems() {
        const checkedItems = this._getCheckedItems(this._items);
        const uids = checkedItems.map((item) => item.uid);
        showConfirmationDialog(this, {
          title: this._i18n.localize(
            "ui.panel.lovelace.cards.todo-list.delete_confirm_title"
          ),
          text: this._i18n.localize(
            "ui.panel.lovelace.cards.todo-list.delete_confirm_text",
            { number: uids.length }
          ),
          dismissText: this._i18n.localize("ui.common.cancel"),
          confirmText: this._i18n.localize("ui.common.delete"),
          destructive: true,
          confirm: () => {
            deleteItems(this._api.callService, this._entityId, uids);
          }
        });
      }
      get _newItem() {
        return this._input;
      }
      _addItem(ev) {
        const newItem = this._newItem;
        if (newItem.value.length > 0) {
          if (this._config?.due_date_period) {
            const item = {
              summary: newItem.value,
              status: "needs_action" /* NeedsAction */
            };
            showTodoItemEditDialog(this, {
              entity: this._entityId,
              item
            });
          } else {
            createItem(this._api.callService, this._entityId, {
              summary: newItem.value
            });
          }
        }
        newItem.value = "";
        if (ev) {
          newItem.focus();
        }
      }
      _deleteItem(ev) {
        const item = this._getItem(ev.target.itemId);
        if (!item) {
          return;
        }
        deleteItems(this._api.callService, this._entityId, [item.uid]);
      }
      _addKeyPress(ev) {
        if (ev.key === "Enter") {
          this._addItem(null);
        }
      }
      _handlePrimaryMenuSelect(ev) {
        if (ev.detail?.item?.value === "reorder") {
          this._toggleReorder();
        } else if (ev.detail?.item?.value === "delete_duplicates") {
          this._deleteDuplicateItems();
        }
      }
      _toggleReorder() {
        this._reordering = !this._reordering;
        this._resetSwipe();
      }
      _deleteDuplicateItems() {
        const entityId = this._entityId;
        const uids = this._getDuplicateItems(
          this._items,
          this._i18n.locale.language
        ).map((item) => item.uid);
        if (!uids.length) {
          return;
        }
        showConfirmationDialog(this, {
          title: this._i18n.localize(
            "ui.panel.lovelace.cards.todo-list.delete_duplicates_confirm_title"
          ),
          text: this._i18n.localize(
            "ui.panel.lovelace.cards.todo-list.delete_duplicates_confirm_text",
            { number: uids.length }
          ),
          dismissText: this._i18n.localize("ui.common.cancel"),
          confirmText: this._i18n.localize("ui.common.delete"),
          destructive: true,
          confirm: async () => {
            try {
              await deleteItems(this._api.callService, entityId, uids);
            } catch (err) {
              this._showActionError(err);
            }
          }
        });
      }
      _swipeEnabled(unavailable) {
        return Boolean(this._config?.swipe_actions) && !unavailable && !this._reordering && !this._dragging && this._todoListSupportsFeature(4 /* UPDATE_TODO_ITEM */);
      }
      _swipeStart(ev) {
        if (!ev.isPrimary || ev.button !== 0) {
          return;
        }
        if (ev.composedPath().some(
          (el) => el instanceof HTMLElement && ["ha-checkbox", "ha-icon-button", "a", "button"].includes(
            el.localName
          )
        )) {
          return;
        }
        if (ev.pointerType === "touch" && (ev.clientX < SWIPE_EDGE_ZONE || ev.clientX > window.innerWidth - SWIPE_EDGE_ZONE)) {
          return;
        }
        this._swipe = {
          item: ev.currentTarget,
          pointerId: ev.pointerId,
          startX: ev.clientX,
          startY: ev.clientY,
          offset: 0,
          horizontal: false
        };
      }
      _swipeMove(ev) {
        if (this._dragging) {
          return;
        }
        const swipe = this._swipe;
        if (!swipe || swipe.pointerId !== ev.pointerId) {
          return;
        }
        const deltaX = ev.clientX - swipe.startX;
        const deltaY = ev.clientY - swipe.startY;
        if (!swipe.horizontal) {
          if (Math.abs(deltaY) > SWIPE_START_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX)) {
            this._swipe = void 0;
            return;
          }
          if (Math.abs(deltaX) < SWIPE_START_THRESHOLD) {
            return;
          }
          swipe.horizontal = true;
          this._moveAnimation.disabled = true;
          swipe.item.setPointerCapture(ev.pointerId);
          swipe.item.classList.add("swiping");
        }
        ev.preventDefault();
        swipe.offset = deltaX;
        swipe.item.style.transform = `translateX(${deltaX}px)`;
        this._updateSwipeIndicator(swipe);
      }
      _updateSwipeIndicator(swipe) {
        const action = this._swipeAction(swipe, false);
        if (!action || swipe.offset === 0) {
          this._swipeIndicator = void 0;
          return;
        }
        clearTimeout(this._swipeReleaseTimeout);
        const reveal = Math.abs(swipe.offset);
        this._card?.style.setProperty("--swipe-reveal", `${reveal}px`);
        this._card?.style.setProperty(
          "--swipe-progress",
          `${Math.min(reveal / this._swipeTriggerDistance(swipe), 1)}`
        );
        const side = swipe.offset > 0 ? "left" : "right";
        const armed = Boolean(this._swipeAction(swipe));
        const current = this._swipeIndicator;
        if (current && !current.releasing && current.action === action && current.side === side && current.armed === armed) {
          return;
        }
        const card = this._card;
        if (!card) {
          return;
        }
        const cardRect = card.getBoundingClientRect();
        const itemRect = swipe.item.getBoundingClientRect();
        const offset = cardRect.top + card.clientTop - card.scrollTop;
        const top2 = Math.ceil(itemRect.top - offset);
        const bottom = Math.floor(itemRect.bottom - offset);
        this._swipeIndicator = {
          top: top2,
          height: bottom - top2,
          side,
          action,
          armed
        };
      }
      _swipeEnd(ev) {
        const swipe = this._swipe;
        if (!swipe || swipe.pointerId !== ev.pointerId) {
          return;
        }
        if (!swipe.horizontal) {
          this._swipe = void 0;
          return;
        }
        this._suppressNextTap = true;
        window.setTimeout(() => {
          this._suppressNextTap = false;
        }, 0);
        const action = this._swipeAction(swipe);
        this._resetSwipe();
        if (action) {
          this._movedItemOffset = swipe.offset;
          this._performSwipeAction(swipe.item.value, action);
        }
      }
      _swipeCancel() {
        this._resetSwipe();
      }
      _resetSwipe() {
        const swipe = this._swipe;
        this._swipe = void 0;
        this._moveAnimation.disabled = this._dragging || this._reordering;
        if (!swipe) {
          return;
        }
        swipe.item.classList.remove("swiping");
        swipe.item.style.transform = "";
        if (!this._swipeIndicator) {
          return;
        }
        this._card?.style.setProperty("--swipe-reveal", "0px");
        this._card?.style.setProperty("--swipe-progress", "0");
        this._swipeIndicator = { ...this._swipeIndicator, releasing: true };
        clearTimeout(this._swipeReleaseTimeout);
        this._swipeReleaseTimeout = window.setTimeout(() => {
          this._swipeIndicator = void 0;
        }, SWIPE_RELEASE_DURATION);
      }
      _swipeTriggerDistance(swipe) {
        return Math.min(
          TODO_SWIPE_MAX_TRIGGER_DISTANCE,
          Math.max(
            SWIPE_MIN_TRIGGER_DISTANCE,
            swipe.item.clientWidth * SWIPE_TRIGGER_RATIO
          )
        );
      }
      _swipeAction(swipe, requireThreshold = true) {
        if (requireThreshold && Math.abs(swipe.offset) < this._swipeTriggerDistance(swipe)) {
          return void 0;
        }
        const item = this._getItem(swipe.item.value);
        if (!item) {
          return void 0;
        }
        const rtl = getComputedStyle(swipe.item).direction === "rtl";
        const towardStart = rtl ? swipe.offset > 0 : swipe.offset < 0;
        return getTodoSwipeAction(
          item.status,
          towardStart ? "start" : "end",
          this._todoListSupportsFeature(2 /* DELETE_TODO_ITEM */)
        );
      }
      async _performSwipeAction(itemId, action) {
        const item = this._getItem(itemId);
        if (!item) {
          return;
        }
        if (action === "delete") {
          const previousItems = this._items;
          const optimisticItems = this._items.filter(
            (itm) => itm.uid !== item.uid
          );
          this._items = optimisticItems;
          try {
            await deleteItems(this._api.callService, this._entityId, [item.uid]);
          } catch (err) {
            if (this._items === optimisticItems) {
              this._items = previousItems;
            }
            this._showActionError(err);
          }
          return;
        }
        const status = action === "complete" ? "completed" /* Completed */ : "needs_action" /* NeedsAction */;
        if (item.status === status) {
          return;
        }
        this._movedItemId = item.uid;
        await this._setItemStatus(item, status, true);
      }
      async _setItemStatus(item, status, optimistic = false) {
        const entityId = this._entityId;
        const move = this._config?.swipe_actions && this._canReorder(false) ? getStatusChangeMove(this._items, item.uid, status) : void 0;
        const previousItems = this._items;
        if (move) {
          const items = this._items.filter((itm) => itm.uid !== item.uid);
          items.splice(move.index, 0, { ...item, status });
          this._items = items;
        } else if (optimistic) {
          this._items = this._items.map(
            (itm) => itm.uid === item.uid ? { ...itm, status } : itm
          );
        }
        const optimisticItems = this._items;
        if (move) {
          this._pendingMoves.set(
            entityId,
            (this._pendingMoves.get(entityId) ?? 0) + 1
          );
        }
        try {
          await updateItem(this._api.callService, entityId, {
            uid: item.uid,
            summary: item.summary,
            status
          });
          if (move) {
            await moveItem(this._api.callWS, entityId, item.uid, move.previousUid);
          }
        } catch (err) {
          if (this._items === optimisticItems) {
            this._items = previousItems;
          }
          this._showActionError(err);
        } finally {
          if (move) {
            const pending = this._pendingMoves.get(entityId) - 1;
            if (pending) {
              this._pendingMoves.set(entityId, pending);
            } else {
              this._pendingMoves.delete(entityId);
            }
          }
          if (this._entityId === entityId && !this._pendingMoves.has(entityId) && this._deferredItems) {
            this._items = this._deferredItems;
            this._deferredItems = void 0;
          }
        }
      }
      _showActionError(err) {
        showAlertDialog(this, {
          title: this._i18n.localize(
            "ui.panel.lovelace.cards.todo-list.action_error"
          ),
          text: typeof err === "object" && err !== null && "message" in err && typeof err.message === "string" ? err.message : err ? String(err) : this._i18n.localize("ui.common.unknown_error")
        });
      }
      _canReorder(unavailable) {
        return !unavailable && (!this._config?.display_order || this._config.display_order === "none" /* NONE */) && this._todoListSupportsFeature(8 /* MOVE_TODO_ITEM */);
      }
      _dragStart() {
        this._resetSwipe();
        this._dragging = true;
        this._moveAnimation.disabled = true;
        this._suppressNextTap = true;
        this._clearTextSelection();
      }
      _dragEnd() {
        if (!this._dragging) {
          return;
        }
        this._dragging = false;
        this._clearTextSelection();
        window.setTimeout(() => {
          this._moveAnimation.disabled = this._reordering;
          this._suppressNextTap = false;
          this._clearTextSelection();
        }, 0);
      }
      _clearTextSelection() {
        window.getSelection()?.removeAllRanges();
      }
      async _itemMoved(ev) {
        ev.stopPropagation();
        const { oldIndex: oldIndex2, newIndex: newIndex2 } = ev.detail;
        await this._moveItem(oldIndex2, newIndex2);
      }
      _findFirstItem(items, start, direction) {
        let item;
        let index2 = direction === "up" ? start - 1 : start;
        while (item?.localName !== "ha-list-item-option") {
          item = items[index2];
          index2 = direction === "up" ? index2 - 1 : index2 + 1;
          if (!item) {
            break;
          }
        }
        return item;
      }
      async _moveItem(oldIndex2, newIndex2) {
        await this.updateComplete;
        const list = this._list;
        const items = list.children;
        const itemId = items[oldIndex2].value;
        const prevItemId = this._findFirstItem(
          items,
          newIndex2,
          newIndex2 < oldIndex2 ? "up" : "down"
        )?.value;
        const previousItems = [...this._items];
        const itemIndex = this._items.findIndex((itm) => itm.uid === itemId);
        const item = this._items.splice(itemIndex, 1)[0];
        if (!prevItemId) {
          this._items.unshift(item);
        } else {
          const prevIndex = this._items.findIndex((itm) => itm.uid === prevItemId);
          this._items.splice(prevIndex + 1, 0, item);
        }
        this._items = [...this._items];
        const optimisticItems = this._items;
        try {
          await moveItem(this._api.callWS, this._entityId, itemId, prevItemId);
        } catch (err) {
          if (this._items === optimisticItems) {
            this._items = previousItems;
          }
          this._showActionError(err);
        }
      }
    };
    HuiTodoListCard.styles = i5`
    ha-card {
      position: relative;
      height: 100%;
      box-sizing: border-box;
      overflow-y: auto;
    }

    .has-header {
      padding-top: 0;
    }

    .addRow {
      padding: 16px;
      padding-bottom: 0;
      position: relative;
    }

    .addRow ha-icon-button {
      --ha-icon-button-size: 32px;
    }

    .addRow,
    .header {
      display: flex;
      flex-direction: row;
      align-items: center;
    }

    .header {
      padding-left: var(--ha-space-4);
      padding-right: var(--ha-space-4);
      padding-inline-start: var(--ha-space-4);
      padding-inline-end: var(--ha-space-4);
      margin-top: var(--ha-space-2);
      justify-content: space-between;
      direction: var(--direction);
    }

    .header h2 {
      color: var(--primary-text-color);
      font-size: inherit;
      font-weight: var(--ha-font-weight-medium);
    }

    .empty {
      padding: var(--ha-space-4) var(--ha-space-8);
      display: inline-block;
    }

    .item {
      margin-top: var(--ha-space-2);
    }

    ha-list-selectable {
      --ha-list-padding: var(--ha-space-1);
    }

    ha-list-item-option {
      --ha-row-item-min-height: 40px;
      height: auto;
      --ha-row-item-padding-inline: var(--ha-space-5);
      --ha-list-item-selected-background: transparent;
      color: var(--primary-text-color);
    }

    .row {
      display: flex;
      justify-content: space-between;
    }

    .multiline .column {
      display: flex;
      flex-direction: column;
      margin-top: var(--ha-space-2);
      margin-bottom: var(--ha-space-2);
      white-space: normal;
    }

    .completed .summary {
      text-decoration: line-through;
    }

    ha-list-item-option.swipeable {
      touch-action: pan-y;
      transition:
        transform var(--ha-animation-duration-fast, 150ms) ease-out,
        background-color var(--ha-animation-duration-fast, 150ms) ease-out;
    }

    ha-list-item-option.swiping {
      position: relative;
      z-index: 1;
      transition: none;
      user-select: none;
      background-color: var(--ha-card-background, var(--card-background-color));
    }

    .swipe-indicator {
      position: absolute;
      left: 0;
      right: 0;
      display: flex;
      align-items: center;
      padding: 0 var(--ha-space-2);
      box-sizing: border-box;
      pointer-events: none;
    }

    .swipe-indicator.right {
      justify-content: flex-end;
    }

    /* The pill grows with the revealed gap up to its content width, matching the
       size of ha-button pills; collapsed it is a circle around the icon */
    .swipe-pill {
      --swipe-pill-size: var(--ha-button-height, var(--button-height, 40px));
      display: flex;
      align-items: center;
      gap: var(--ha-space-1);
      box-sizing: border-box;
      height: var(--swipe-pill-size);
      min-width: var(--swipe-pill-size);
      width: calc(var(--swipe-reveal, 0px) - 2 * var(--ha-space-2));
      max-width: max-content;
      padding: 0 var(--ha-space-4) 0 var(--ha-space-2);
      overflow: hidden;
      white-space: nowrap;
      border-radius: var(--ha-border-radius-pill);
      font-size: var(--ha-font-size-l);
      font-weight: var(--ha-font-weight-medium);
      line-height: 1;
      color: var(--ha-color-white);
      background-color: var(--swipe-pill-color);
      opacity: var(--swipe-progress, 0);
      /* Dimmed until releasing would trigger the action, then abruptly brighter
         so the threshold is clearly felt, in light and dark themes alike */
      filter: brightness(0.7);
    }

    .swipe-indicator.armed .swipe-pill {
      filter: brightness(1.1);
    }

    .swipe-pill ha-svg-icon {
      flex: none;
      --mdc-icon-size: 24px;
    }

    /* The pill clips the label while narrow, so its size only follows the swipe */
    .swipe-pill span {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .swipe-indicator.releasing .swipe-pill {
      transition:
        width var(--ha-animation-duration-fast, 150ms) ease-out,
        opacity var(--ha-animation-duration-fast, 150ms) ease-out;
    }

    .swipe-indicator.complete {
      --swipe-pill-color: var(--ha-color-fill-success-loud-resting);
    }

    .swipe-indicator.uncomplete {
      --swipe-pill-color: var(--ha-color-fill-primary-loud-resting);
    }

    .swipe-indicator.delete {
      --swipe-pill-color: var(--ha-color-fill-danger-loud-resting);
    }

    .description,
    .due {
      font-size: var(--ha-font-size-s);
      color: var(--secondary-text-color);
    }

    .description {
      white-space: initial;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      line-clamp: 3;
      -webkit-box-orient: vertical;
    }

    .description p {
      margin: 0;
    }

    .description a {
      color: var(--primary-color);
    }

    .due {
      display: flex;
      align-items: center;
    }

    .due ha-svg-icon {
      margin-right: 4px;
      margin-inline-end: 4px;
      margin-inline-start: initial;
      --mdc-icon-size: 14px;
    }

    .due.overdue {
      color: var(--warning-color);
    }

    .completed .due.overdue {
      color: var(--secondary-text-color);
    }

    .handle {
      cursor: move; /* fallback if grab cursor is unsupported */
      cursor: grab;
      height: 24px;
      padding: 0 4px;
    }

    .hold-to-reorder .draggable {
      cursor: grab;
    }

    .hold-to-reorder .draggable,
    .hold-to-reorder .draggable .column {
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
    }

    .draggable.sortable-chosen {
      cursor: grabbing;
    }

    /* Sortable sets its own transition after applying the initial FLIP offset. */
    swipe-todo-sortable:has(.sortable-chosen) .swipeable {
      transition: none;
    }

    .draggable.sortable-chosen:not(.sortable-drag) {
      box-shadow: 0 0 0 2px var(--primary-color);
      border-radius: var(--ha-border-radius-sm);
    }

    /* With the forced fallback the held row itself is the ghost; keep the
       chosen look instead of swipe-todo-sortable's dimmed, tinted placeholder. */
    .hold-to-reorder .draggable.sortable-ghost {
      background: transparent;
      opacity: 1;
    }

    .deleteItemButton {
      position: relative;
      left: 8px;
      inset-inline-start: 8px;
      inset-inline-end: initial;
    }

    ha-input {
      flex-grow: 1;
    }

    .divider {
      height: 1px;
      background-color: var(--divider-color);
      margin: 10px 0;
    }

    .clearall {
      cursor: pointer;
    }

    .todoList {
      display: block;
      padding: 8px;
    }

    .warning {
      color: var(--error-color);
    }
  `;
    __decorateClass([
      r9()
    ], HuiTodoListCard.prototype, "_config", 2);
    __decorateClass([
      r9()
    ], HuiTodoListCard.prototype, "_entityId", 2);
    __decorateClass([
      r9(),
      consumeEntityState({ entityIdPath: ["_entityId"] })
    ], HuiTodoListCard.prototype, "_stateObj", 2);
    __decorateClass([
      consume({ context: statesContext, subscribe: true })
    ], HuiTodoListCard.prototype, "_states", 2);
    __decorateClass([
      consume({ context: entitiesContext, subscribe: true })
    ], HuiTodoListCard.prototype, "_entities", 2);
    __decorateClass([
      r9(),
      consume({ context: internationalizationContext, subscribe: true })
    ], HuiTodoListCard.prototype, "_i18n", 2);
    __decorateClass([
      consume({ context: formattersContext, subscribe: true })
    ], HuiTodoListCard.prototype, "_formatters", 2);
    __decorateClass([
      r9(),
      consume({ context: configContext, subscribe: true }),
      transform({
        transformer: ({ config }) => config
      })
    ], HuiTodoListCard.prototype, "_hassConfig", 2);
    __decorateClass([
      r9(),
      consume({ context: uiContext, subscribe: true }),
      transform({
        transformer: ({ themes }) => themes
      })
    ], HuiTodoListCard.prototype, "_themes", 2);
    __decorateClass([
      consume({ context: connectionContext, subscribe: true }),
      transform({
        transformer: ({ connection }) => connection
      })
    ], HuiTodoListCard.prototype, "_connection", 2);
    __decorateClass([
      consume({ context: apiContext, subscribe: true })
    ], HuiTodoListCard.prototype, "_api", 2);
    __decorateClass([
      r9(),
      consume({ context: reducedMotionContext, subscribe: true })
    ], HuiTodoListCard.prototype, "_reducedMotion", 2);
    __decorateClass([
      r9()
    ], HuiTodoListCard.prototype, "_items", 2);
    __decorateClass([
      r9()
    ], HuiTodoListCard.prototype, "_reordering", 2);
    __decorateClass([
      e7("ha-input", true)
    ], HuiTodoListCard.prototype, "_input", 2);
    __decorateClass([
      e7("ha-list-selectable")
    ], HuiTodoListCard.prototype, "_list", 2);
    __decorateClass([
      e7("ha-card")
    ], HuiTodoListCard.prototype, "_card", 2);
    __decorateClass([
      r9()
    ], HuiTodoListCard.prototype, "_swipeIndicator", 2);
  }
});

// src/swipe-todo-card.ts
init_ha_runtime();
init_hui_todo_list_card();
init_hui_todo_list_editor();

// frontend/node_modules/@lit-labs/observers/resize-controller.js
init_async_directive();
init_directive();
init_is_server();
var h6 = class {
  constructor(t8, { target: s9, config: h7, callback: e14, skipInitial: r11 }) {
    this.t = /* @__PURE__ */ new Set(), this.o = false, this.i = false, this.h = t8, null !== s9 && this.t.add(s9 ?? t8), this.l = h7, this.o = r11 ?? this.o, this.callback = e14, o7 || (window.ResizeObserver ? (this.u = new ResizeObserver((t9) => {
      this.handleChanges(t9), this.h.requestUpdate();
    }), t8.addController(this)) : console.warn("ResizeController error: browser does not support ResizeObserver."));
  }
  handleChanges(t8) {
    this.value = this.callback?.(t8, this.u);
  }
  hostConnected() {
    for (const t8 of this.t) this.observe(t8);
  }
  hostDisconnected() {
    this.disconnect();
  }
  async hostUpdated() {
    !this.o && this.i && this.handleChanges([]), this.i = false;
  }
  observe(t8) {
    this.t.add(t8), this.u.observe(t8, this.l), this.i = true, this.h.requestUpdate();
  }
  unobserve(t8) {
    this.t.delete(t8), this.u.unobserve(t8);
  }
  disconnect() {
    this.u.disconnect();
  }
  target(t8) {
    return e13(this, t8);
  }
};
var e13 = e2(class extends f2 {
  constructor() {
    super(...arguments), this.observing = false;
  }
  render(t8, s9) {
  }
  update(t8, [s9, i10]) {
    this.controller = s9, this.part = t8, this.observe = i10, false === i10 ? (s9.unobserve(t8.element), this.observing = false) : false === this.observing && (s9.observe(t8.element), this.observing = true);
  }
  disconnected() {
    this.controller?.unobserve(this.part.element), this.observing = false;
  }
  reconnected() {
    false !== this.observe && false === this.observing && (this.controller?.observe(this.part.element), this.observing = true);
  }
});

// frontend/src/panels/todo/ha-panel-todo.ts
init_mdi();
init_lit();
init_decorators();
init_memoize_one_esm();
init_is_component_loaded();

// frontend/src/common/decorators/storage.ts
var StorageClass = class {
  constructor(store = window.localStorage) {
    this._storage = {};
    this._listeners = {};
    this.storage = store;
    if (this.storage !== window.localStorage) {
      return;
    }
    window.addEventListener("storage", (ev) => {
      if (ev.key && this.hasKey(ev.key)) {
        this._storage[ev.key] = ev.newValue ? JSON.parse(ev.newValue) : ev.newValue;
        if (this._listeners[ev.key]) {
          this._listeners[ev.key].forEach(
            (listener) => listener(
              ev.oldValue ? JSON.parse(ev.oldValue) : ev.oldValue,
              this._storage[ev.key]
            )
          );
        }
      }
    });
  }
  addFromStorage(storageKey) {
    if (!this._storage[storageKey]) {
      const data = this.storage.getItem(storageKey);
      if (data) {
        this._storage[storageKey] = JSON.parse(data);
      }
    }
  }
  subscribeChanges(storageKey, callback) {
    const listeners = this._listeners[storageKey];
    if (listeners) {
      listeners.push(callback);
    } else {
      this._listeners[storageKey] = [callback];
    }
    return () => {
      this.unsubscribeChanges(storageKey, callback);
    };
  }
  unsubscribeChanges(storageKey, callback) {
    if (!(storageKey in this._listeners)) {
      return;
    }
    const index2 = this._listeners[storageKey].indexOf(callback);
    if (index2 !== -1) {
      this._listeners[storageKey].splice(index2, 1);
    }
  }
  hasKey(storageKey) {
    return storageKey in this._storage;
  }
  getValue(storageKey) {
    if (!(storageKey in this._storage)) {
      this.addFromStorage(storageKey);
    }
    return this._storage[storageKey];
  }
  setValue(storageKey, value) {
    const oldValue = this._storage[storageKey];
    this._storage[storageKey] = value;
    try {
      if (value === void 0) {
        this.storage.removeItem(storageKey);
      } else {
        this.storage.setItem(storageKey, JSON.stringify(value));
      }
    } catch (_err) {
    } finally {
      if (this._listeners[storageKey]) {
        this._listeners[storageKey].forEach(
          (listener) => listener(oldValue, value)
        );
      }
    }
  }
};
var storages = {};
var getStorage = (storageName = "localStorage") => {
  if (!(storageName in storages)) {
    storages[storageName] = new StorageClass(window[storageName]);
  }
  return storages[storageName];
};
function storage(options) {
  return (proto, propertyKey) => {
    if (typeof propertyKey === "object") {
      throw new Error("This decorator does not support this compilation type.");
    }
    const storageInstance = getStorage(options.storage);
    const storageKey = options.key || String(propertyKey);
    storageInstance.addFromStorage(storageKey);
    const subscribeChanges = options.subscribe !== false ? (el) => storageInstance.subscribeChanges(
      storageKey,
      (oldValue, _newValue) => {
        el.requestUpdate(propertyKey, oldValue);
      }
    ) : void 0;
    const getValue = () => storageInstance.hasKey(storageKey) ? options.deserializer ? options.deserializer(storageInstance.getValue(storageKey)) : storageInstance.getValue(storageKey) : void 0;
    const setValue = (el, value) => {
      let oldValue;
      if (options.state) {
        oldValue = getValue();
      }
      storageInstance.setValue(
        storageKey,
        options.serializer ? options.serializer(value) : value
      );
      if (options.state) {
        el.requestUpdate(propertyKey, oldValue);
      }
    };
    const performUpdate = proto.performUpdate;
    proto.performUpdate = function() {
      this.__initialized = true;
      performUpdate.call(this);
    };
    if (options.subscribe) {
      const connectedCallback = proto.connectedCallback;
      const disconnectedCallback = proto.disconnectedCallback;
      const disconnectedValues = /* @__PURE__ */ new WeakMap();
      proto.connectedCallback = function() {
        connectedCallback.call(this);
        const el = this;
        if (!el.__unbsubLocalStorage) {
          el.__unbsubLocalStorage = subscribeChanges?.(this);
        }
        if (disconnectedValues.has(el)) {
          const oldValue = disconnectedValues.get(el);
          disconnectedValues.delete(el);
          if (oldValue !== storageInstance.getValue(storageKey)) {
            el.requestUpdate(propertyKey, oldValue);
          }
        }
      };
      proto.disconnectedCallback = function() {
        disconnectedCallback.call(this);
        const el = this;
        el.__unbsubLocalStorage?.();
        el.__unbsubLocalStorage = void 0;
        disconnectedValues.set(el, storageInstance.getValue(storageKey));
      };
    }
    const descriptor = Object.getOwnPropertyDescriptor(proto, propertyKey);
    let newDescriptor;
    if (descriptor === void 0) {
      newDescriptor = {
        get() {
          return getValue();
        },
        set(value) {
          if (this.__initialized || getValue() === void 0) {
            setValue(this, value);
          }
        },
        configurable: true,
        enumerable: true
      };
    } else {
      const oldSetter = descriptor.set;
      newDescriptor = {
        ...descriptor,
        get() {
          return getValue();
        },
        set(value) {
          if (this.__initialized || getValue() === void 0) {
            setValue(this, value);
          }
          oldSetter?.call(this, value);
        }
      };
    }
    Object.defineProperty(proto, propertyKey, newDescriptor);
  };
}

// frontend/src/panels/todo/ha-panel-todo.ts
init_fire_event();
init_supports_feature();

// frontend/src/data/main_window.ts
var MAIN_WINDOW_NAME = "ha-main-window";

// frontend/src/common/dom/get_main_window.ts
var mainWindow = (() => {
  try {
    return window.name === MAIN_WINDOW_NAME ? window : parent.name === MAIN_WINDOW_NAME ? parent : top;
  } catch {
    return window;
  }
})();

// frontend/src/dialogs/make-dialog-manager.ts
var LOADED = {};
var OPEN_DIALOG_STACK = [];
var FOCUS_TARGET = Symbol.for("HA focus target");
var closeDialog = async (dialogTag, historyState) => {
  if (!(dialogTag in LOADED)) {
    return true;
  }
  const dialogElement = await LOADED[dialogTag].element;
  if (dialogElement && dialogElement.closeDialog) {
    return dialogElement.closeDialog(historyState) !== false;
  }
  return true;
};
var closeAllDialogs = async () => {
  for (let i10 = OPEN_DIALOG_STACK.length - 1; i10 >= 0; i10--) {
    const closed = !OPEN_DIALOG_STACK[i10] || // eslint-disable-next-line no-await-in-loop
    await closeDialog(OPEN_DIALOG_STACK[i10].dialogTag);
    if (!closed) {
      return false;
    }
  }
  return true;
};

// frontend/src/common/navigate.ts
init_fire_event();

// frontend/src/common/url/current-path.ts
var currentPath = () => false ? mainWindow.location.hash.substring(1) : mainWindow.location.pathname;

// frontend/src/common/navigate.ts
var DIALOG_WAIT_TIMEOUT = 500;
var ensureDialogsClosed = async (timestamp) => {
  const { history } = mainWindow;
  if (!history.state?.dialog || Date.now() - timestamp >= DIALOG_WAIT_TIMEOUT) {
    return true;
  }
  const closed = await closeAllDialogs();
  if (!closed) {
    console.warn("Navigation blocked, because dialog refused to close");
    return false;
  }
  await new Promise((resolve) => {
    setTimeout(resolve);
  });
  return ensureDialogsClosed(timestamp);
};
var unsavedChangesGuards = /* @__PURE__ */ new Set();
var dirtyGuards = () => [...unsavedChangesGuards].filter((guard) => guard.isDirty());
var pendingUnsavedPrompt;
var committedNavigations = 0;
var readEntry = () => ({
  path: currentPath(),
  from: mainWindow.history.state?.from
});
var currentEntry = readEntry();
var rememberCurrentEntry = () => {
  currentEntry = readEntry();
};
var popRequestedFromPath;
var ensureUnsavedChangesConfirmed = () => {
  const guards = dirtyGuards();
  if (!guards.length) {
    return Promise.resolve(true);
  }
  if (!pendingUnsavedPrompt) {
    pendingUnsavedPrompt = (async () => {
      try {
        for (const guard of guards) {
          if (!await guard.prompt()) {
            return false;
          }
        }
        return true;
      } finally {
        pendingUnsavedPrompt = void 0;
      }
    })();
  }
  return pendingUnsavedPrompt;
};
var buildHistoryState = (data, from) => {
  const state = typeof data === "object" ? data : void 0;
  if (from === void 0) {
    return state ?? null;
  }
  return { ...state, from };
};
var performNavigation = async (path, options) => {
  const keepDialogs = options?.keepDialogs || false;
  const canProceed = await (keepDialogs || ensureDialogsClosed(Date.now()));
  if (!canProceed) {
    return false;
  }
  const replace = options?.replace || false;
  if (false) {
    const url = new URL(
      path,
      `${mainWindow.location.origin}${mainWindow.location.hash.substring(1)}`
    );
    path = `${mainWindow.location.pathname}${url.search}#${url.pathname}`;
  }
  const { history } = mainWindow;
  if (replace && keepDialogs) {
    history.replaceState(history.state, "", path);
  } else if (replace) {
    const { root, from } = history.state ?? {};
    const data = root ? { root: true } : options?.data;
    history.replaceState(buildHistoryState(data, from), "", path);
  } else {
    history.pushState(
      buildHistoryState(options?.data, currentPath()),
      "",
      path
    );
  }
  rememberCurrentEntry();
  fireEvent(mainWindow, "location-changed", {
    replace
  });
  committedNavigations += 1;
  return true;
};
var navigate = async (path, options) => {
  if (path !== currentPath()) {
    const navigationsBeforePrompt = committedNavigations;
    if (!await ensureUnsavedChangesConfirmed()) {
      return false;
    }
    if (committedNavigations !== navigationsBeforePrompt) {
      return false;
    }
  }
  return performNavigation(path, options);
};
var canGoBack = () => mainWindow.history.state?.from !== void 0;
var goBack = async (fallbackPath) => {
  const canProceed = await ensureDialogsClosed(Date.now());
  if (!canProceed) {
    return;
  }
  if (canGoBack()) {
    popRequestedFromPath = currentEntry.path;
    mainWindow.history.back();
    return;
  }
  await performNavigation(fallbackPath || "/", { replace: true });
};

// frontend/src/common/url/construct-url.ts
var constructUrlCurrentPath = (searchParams) => {
  const base = window.location.pathname;
  const hash = false ? window.location.hash : "";
  return `${searchParams ? `${base}?${searchParams}` : base}${hash}`;
};

// frontend/src/common/url/search-params.ts
var extractSearchParamsObject = () => {
  const query = {};
  const searchParams = new URLSearchParams(mainWindow.location.search);
  for (const [key, value] of searchParams.entries()) {
    query[key] = value;
  }
  return query;
};

// frontend/src/common/url/query-params.ts
init_ensure_array();
var getSearchParam = (searchParams, key) => {
  if (typeof searchParams === "string") {
    return new URLSearchParams(searchParams).get(key);
  }
  if (searchParams instanceof URLSearchParams) {
    return searchParams.get(key);
  }
  return searchParams[key] ?? null;
};
function decodeQueryParams(searchParams, config) {
  const params = {};
  for (const key of config.list ?? []) {
    const value = getSearchParam(searchParams, key);
    if (value) {
      params[key] = value.split(",");
    }
  }
  for (const key of config.date ?? []) {
    const value = getSearchParam(searchParams, key);
    if (value) {
      const date = new Date(value);
      if (!Number.isNaN(date.getTime())) {
        params[key] = date;
      }
    }
  }
  for (const { key, trueValue } of config.boolean ?? []) {
    if (getSearchParam(searchParams, key) === trueValue) {
      params[key] = true;
    }
  }
  for (const key of config.string ?? []) {
    const value = getSearchParam(searchParams, key);
    if (value) {
      params[key] = value;
    }
  }
  return params;
}
function createQueryString(values, config) {
  const searchParams = new URLSearchParams();
  for (const key of config.list ?? []) {
    const value = values[key];
    if (Array.isArray(value) && value.length) {
      searchParams.append(key, value.join(","));
    }
  }
  for (const key of config.date ?? []) {
    const value = values[key];
    if (value instanceof Date) {
      searchParams.append(key, value.toISOString());
    }
  }
  for (const { key, trueValue } of config.boolean ?? []) {
    if (values[key]) {
      searchParams.append(key, trueValue);
    }
  }
  for (const key of config.string ?? []) {
    const value = values[key];
    if (typeof value === "string" && value) {
      searchParams.append(key, value);
    }
  }
  return searchParams.toString();
}

// frontend/src/common/url/todo-query-params.ts
var todoQueryParamConfig = {
  string: ["entity_id"],
  boolean: [{ key: "add_item", trueValue: "true" }]
};
var decodeTodoQueryParams = (searchParams) => decodeQueryParams(searchParams, todoQueryParamConfig);
var createTodoQueryString = (values) => createQueryString(values, todoQueryParamConfig);

// frontend/src/panels/todo/ha-panel-todo.ts
init_ha_dropdown();
init_ha_dropdown_item();
init_ha_icon_button();
init_ha_svg_icon();

// frontend/src/components/swipe-todo-two-pane-top-app-bar-fixed.ts
init_lit();
init_decorators();
init_class_map2();

// frontend/src/resources/styles.ts
init_lit();
var buttonLinkStyle = i5`
  button.link {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font: inherit;
    text-align: left;
    text-decoration: underline;
    cursor: pointer;
    outline: none;
  }
`;
var haStyle = i5`
  :host {
    font-family: var(--ha-font-family-body);
    -webkit-font-smoothing: var(--ha-font-smoothing);
    -moz-osx-font-smoothing: var(--ha-moz-osx-font-smoothing);
    font-size: var(--ha-font-size-m);
    font-weight: var(--ha-font-weight-normal);
    line-height: var(--ha-line-height-normal);
  }

  app-header div[sticky] {
    height: 48px;
  }

  app-toolbar [main-title] {
    margin-left: 20px;
    margin-inline-start: 20px;
    margin-inline-end: initial;
  }

  .header {
    transition:
      box-shadow 200ms linear,
      width var(--ha-animation-duration-normal) ease,
      padding-left var(--ha-animation-duration-normal) ease,
      padding-right var(--ha-animation-duration-normal) ease;
  }

  @media (prefers-reduced-motion: reduce) {
    .header {
      transition: box-shadow 200ms linear;
    }
  }

  h1 {
    font-family: var(--ha-font-family-heading);
    -webkit-font-smoothing: var(--ha-font-smoothing);
    -moz-osx-font-smoothing: var(--ha-moz-osx-font-smoothing);
    font-size: var(--ha-font-size-2xl);
    font-weight: var(--ha-font-weight-normal);
    line-height: var(--ha-line-height-condensed);
  }

  h2 {
    font-family: var(--ha-font-family-body);
    -webkit-font-smoothing: var(--ha-font-smoothing);
    -moz-osx-font-smoothing: var(--ha-moz-osx-font-smoothing);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: var(--ha-font-size-xl);
    font-weight: var(--ha-font-weight-medium);
    line-height: var(--ha-line-height-normal);
  }

  h3 {
    font-family: var(--ha-font-family-body);
    -webkit-font-smoothing: var(--ha-font-smoothing);
    -moz-osx-font-smoothing: var(--ha-moz-osx-font-smoothing);
    font-size: var(--ha-font-size-l);
    font-weight: var(--ha-font-weight-normal);
    line-height: var(--ha-line-height-normal);
  }

  a {
    color: var(--primary-color);
  }

  .secondary {
    color: var(--secondary-text-color);
  }

  .error {
    color: var(--error-color);
  }

  .warning {
    color: var(--error-color);
  }

  ${buttonLinkStyle}

  .card-actions a {
    text-decoration: none;
  }

  .card-actions .warning {
    --mdc-theme-primary: var(--error-color);
  }

  .layout.horizontal,
  .layout.vertical {
    display: flex;
  }
  .layout.inline {
    display: inline-flex;
  }
  .layout.horizontal {
    flex-direction: row;
  }
  .layout.vertical {
    flex-direction: column;
  }
  .layout.wrap {
    flex-wrap: wrap;
  }
  .layout.no-wrap {
    flex-wrap: nowrap;
  }
  .layout.center,
  .layout.center-center {
    align-items: center;
  }
  .layout.bottom {
    align-items: flex-end;
  }
  .layout.center-justified,
  .layout.center-center {
    justify-content: center;
  }
  .flex {
    flex: 1;
    flex-basis: 0.000000001px;
  }
  .flex-auto {
    flex: 1 1 auto;
  }
  .flex-none {
    flex: none;
  }
  .layout.justified {
    justify-content: space-between;
  }
`;
var haStyleDialog = i5`
  ha-dialog,
  ha-adaptive-dialog {
    --mdc-dialog-min-width: 400px;
    --mdc-dialog-max-width: 600px;
    --mdc-dialog-max-width: min(600px, 95vw);
    --justify-action-buttons: space-between;
    --dialog-container-padding: var(--safe-area-inset-top, 0)
      var(--safe-area-inset-right, 0) var(--safe-area-inset-bottom, 0)
      var(--safe-area-inset-left, 0);
    --dialog-surface-padding: 0px;
  }

  ha-dialog .form,
  ha-adaptive-dialog .form {
    color: var(--primary-text-color);
  }

  a {
    color: var(--primary-color);
  }

  /* make dialog fullscreen on small screens */
  @media all and (max-width: 450px), all and (max-height: 500px) {
    ha-dialog,
    ha-adaptive-dialog {
      --mdc-dialog-min-width: 100vw;
      --mdc-dialog-max-width: 100vw;
      --mdc-dialog-min-height: 100vh;
      --mdc-dialog-min-height: 100svh;
      --mdc-dialog-max-height: 100vh;
      --mdc-dialog-max-height: 100svh;
      --dialog-container-padding: 0px;
      --dialog-surface-padding: var(--safe-area-inset-top, 0)
        var(--safe-area-inset-right, 0) var(--safe-area-inset-bottom, 0)
        var(--safe-area-inset-left, 0);
      --vertical-align-dialog: flex-end;
    }
    ha-dialog {
      --ha-dialog-border-radius: var(--ha-border-radius-square);
    }
  }
  .error {
    color: var(--error-color);
  }
`;
var haStyleDialogFixedTop = i5`
  ha-dialog,
  ha-adaptive-dialog {
    /* Pin dialog to top so it doesn't jump when content changes size */
    --vertical-align-dialog: flex-start;
    --dialog-surface-margin-top: var(--ha-space-10);
    --mdc-dialog-max-height: calc(
      100vh - var(--dialog-surface-margin-top) - var(--ha-space-2) - var(
          --safe-area-inset-y,
          0px
        )
    );
    --mdc-dialog-max-height: calc(
      100svh - var(--dialog-surface-margin-top) - var(--ha-space-2) - var(
          --safe-area-inset-y,
          0px
        )
    );
    --ha-dialog-max-height: calc(
      100vh - var(--dialog-surface-margin-top) - var(--ha-space-2) - var(
          --safe-area-inset-y,
          0px
        )
    );
    --ha-dialog-max-height: calc(
      100svh - var(--dialog-surface-margin-top) - var(--ha-space-2) - var(
          --safe-area-inset-y,
          0px
        )
    );
  }

  @media all and (max-width: 450px), all and (max-height: 500px) {
    ha-dialog,
    ha-adaptive-dialog {
      /* When in fullscreen, dialog should be attached to top */
      --dialog-surface-margin-top: 0px;
      --mdc-dialog-min-height: 100vh;
      --mdc-dialog-min-height: 100svh;
      --mdc-dialog-max-height: 100vh;
      --mdc-dialog-max-height: 100svh;
      --ha-dialog-max-height: 100vh;
      --ha-dialog-max-height: 100svh;
    }
  }
`;
var haStyleScrollbar = i5`
  .ha-scrollbar::-webkit-scrollbar {
    width: 0.4rem;
    height: 0.4rem;
  }

  .ha-scrollbar::-webkit-scrollbar-thumb {
    border-radius: var(--ha-border-radius-sm);
    background: var(--scrollbar-thumb-color);
  }

  .ha-scrollbar {
    overflow-y: auto;
    scrollbar-color: var(--scrollbar-thumb-color) transparent;
    scrollbar-width: thin;
  }
`;
var baseEntrypointStyles = i5`
  body {
    background-color: var(--primary-background-color);
    color: var(--primary-text-color);
    height: calc(100vh - 32px);
    width: 100vw;
  }
`;

// frontend/src/components/ha-top-app-bar-fixed.ts
init_lit();
init_decorators();
init_class_map2();
var PASSIVE_EVENT_OPTIONS = { passive: true };
var haTopAppBarFixedStyles = i5`
  :host {
    display: block;
    position: relative;
    height: 100vh;
    overflow: hidden;
    --total-top-app-bar-height: calc(
      var(--header-height, 0px) + var(--sub-row-height, 0px)
    );
    --sub-row-height: 0px;
  }

  .top-app-bar {
    box-sizing: border-box;
    color: var(--app-header-text-color, #fff);
    background-color: var(--app-header-background-color, var(--primary-color));
    position: absolute;
    top: 0;
    inset-inline-start: 0;
    inset-inline-end: 0;
    width: 100%;
    z-index: 4;
    padding-top: var(--safe-area-inset-top);
    transition:
      box-shadow var(--ha-animation-duration-normal) ease,
      width var(--ha-animation-duration-normal) ease,
      padding-left var(--ha-animation-duration-normal) ease,
      padding-right var(--ha-animation-duration-normal) ease;
  }

  .top-app-bar.scrolled:not(.pane-header) {
    box-shadow: var(--ha-box-shadow-s);
  }

  .row {
    box-sizing: border-box;
    display: flex;
    width: 100%;
    padding-right: var(--safe-area-inset-right, 0px);
    align-items: center;
    height: var(--header-height);
    border-bottom: var(--app-header-border-bottom);
  }

  :host([narrow]) .row,
  :host([narrow]) .sub-row {
    padding-left: var(--safe-area-inset-left, 0px);
  }

  .top-app-bar.has-sub-row .row {
    border-bottom: 0;
  }

  .sub-row {
    box-sizing: border-box;
    display: block;
    width: 100%;
    padding-right: var(--safe-area-inset-right, 0px);
    overflow: hidden;
    border-bottom: var(--app-header-border-bottom);
  }

  .sub-row slot,
  .sub-row ::slotted(*) {
    box-sizing: border-box;
    display: block;
    width: 100%;
  }

  .sub-row[hidden] {
    display: none;
  }

  .section {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    min-width: 0;
    height: 100%;
    padding: 0 var(--ha-space-3);
  }

  #navigation {
    flex: 1 1 auto;
  }

  .section.center {
    flex: 1 1 auto;
    justify-content: center;
    text-align: center;
  }

  .section.end {
    flex: none;
    justify-content: flex-end;
  }

  .title {
    display: block;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: var(--ha-font-size-xl);
    font-weight: var(--ha-font-weight-normal);
    line-height: var(--header-height);
    padding-inline-start: var(--ha-space-6);
  }

  :host([narrow]) .title {
    padding-inline-start: var(--ha-space-2);
  }

  .top-app-bar-fixed-adjust {
    box-sizing: border-box;
    position: absolute;
    top: calc(
      var(--total-top-app-bar-height, 0px) + var(--safe-area-inset-top, 0px)
    );
    bottom: 0;
    inset-inline-start: 0;
    inset-inline-end: 0;
    padding-bottom: var(--safe-area-inset-bottom);
    padding-right: var(--safe-area-inset-right);
    overflow: auto;
  }

  :host([narrow]) .top-app-bar-fixed-adjust {
    padding-left: var(--safe-area-inset-left);
  }
`;
var HaTopAppBarFixed = class extends i7 {
  constructor() {
    super(...arguments);
    this.narrow = false;
    this.backButton = false;
    this.centerTitle = false;
    this._hasSubRow = false;
    this._syncScrollState = () => {
      const scrollTop = this.scrollTarget instanceof Window ? this.scrollTarget.pageYOffset : this.scrollTarget.scrollTop;
      this._barElement?.classList.toggle("scrolled", scrollTop > 0);
    };
    this._subRowSlotChanged = (ev) => {
      const slot = ev.currentTarget;
      this._hasSubRow = slot.assignedNodes({ flatten: true }).some(
        (node) => node.nodeType !== Node.TEXT_NODE || Boolean(node.textContent?.trim())
      );
    };
    this._updateSubRowHeight = () => {
      const subRowHeight = this._hasSubRow ? this._subRowElement?.offsetHeight || 0 : 0;
      this.style.setProperty("--sub-row-height", `${subRowHeight}px`);
    };
  }
  get scrollTarget() {
    return this._scrollTarget || this._scrollElement || window;
  }
  set scrollTarget(value) {
    const old = this.scrollTarget;
    this._unregisterListeners();
    this._scrollTarget = value;
    this.requestUpdate("scrollTarget", old);
    if (this.isConnected) {
      this._registerListeners();
      this._syncScrollState();
    }
  }
  _isPaneHeader() {
    return false;
  }
  render() {
    return b`${this._renderHeader()}${this._renderContent()}`;
  }
  connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated) {
      this._observeSubRowHeight();
      this._updateSubRowHeight();
      this._registerListeners();
      this._syncScrollState();
    }
  }
  _renderHeader() {
    const title = b`<span class="title">
      <slot name="title"></slot>
    </span>`;
    const paneHeader = this._isPaneHeader();
    return b`
      <header
        class="top-app-bar ${e8({
      "pane-header": paneHeader,
      "has-sub-row": this._hasSubRow
    })}"
      >
        <div class="row">
          ${paneHeader ? b`<section class="section" id="title">
                  ${this._renderNavigationIcon()} ${title}
                </section>` : A}
          <section class="section" id="navigation">
            ${paneHeader ? A : b`${this._renderNavigationIcon()}
                  ${this.centerTitle ? A : title}`}
          </section>
          ${!paneHeader && this.centerTitle ? b`<section class="section center">${title}</section>` : A}
          <section class="section end" id="actions" role="toolbar">
            <slot name="actionItems"></slot>
          </section>
        </div>
        <div class="sub-row" ?hidden=${!this._hasSubRow}>
          <slot name="subRow" @slotchange=${this._subRowSlotChanged}></slot>
        </div>
      </header>
    `;
  }
  _renderNavigationIcon() {
    return b`
      <slot name="navigationIcon">
        ${this.backButton ? b`
                <ha-icon-button-arrow-prev
                  @click=${this._handleBackClick}
                ></ha-icon-button-arrow-prev>
              ` : b`<ha-menu-button></ha-menu-button>`}
      </slot>
    `;
  }
  _renderContent() {
    return b`<div class="top-app-bar-fixed-adjust ha-scrollbar">
      <slot></slot>
    </div>`;
  }
  firstUpdated(changedProperties) {
    super.firstUpdated(changedProperties);
    this._observeSubRowHeight();
    this._updateSubRowHeight();
    this._registerListeners();
    this._syncScrollState();
  }
  updated(changedProperties) {
    super.updated(changedProperties);
    if (changedProperties.has("_hasSubRow")) {
      this._updateSubRowHeight();
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this._unobserveSubRowHeight();
    this._unregisterListeners();
  }
  _handleBackClick(ev) {
    ev.stopPropagation();
    goBack();
  }
  _registerListeners() {
    this.scrollTarget.addEventListener(
      "scroll",
      this._syncScrollState,
      PASSIVE_EVENT_OPTIONS
    );
  }
  _unregisterListeners() {
    this.scrollTarget.removeEventListener("scroll", this._syncScrollState);
  }
  _observeSubRowHeight() {
    if (this._subRowResizeObserver || !this._subRowElement || typeof ResizeObserver === "undefined") {
      return;
    }
    this._subRowResizeObserver = new ResizeObserver(this._updateSubRowHeight);
    this._subRowResizeObserver.observe(this._subRowElement);
  }
  _unobserveSubRowHeight() {
    this._subRowResizeObserver?.disconnect();
    this._subRowResizeObserver = void 0;
  }
};
HaTopAppBarFixed.styles = [
  haStyleScrollbar,
  haTopAppBarFixedStyles
];
__decorateClass([
  n6({ type: Boolean, reflect: true })
], HaTopAppBarFixed.prototype, "narrow", 2);
__decorateClass([
  n6({ attribute: "back-button", type: Boolean })
], HaTopAppBarFixed.prototype, "backButton", 2);
__decorateClass([
  n6({ attribute: "center-title", type: Boolean })
], HaTopAppBarFixed.prototype, "centerTitle", 2);
__decorateClass([
  e7(".top-app-bar")
], HaTopAppBarFixed.prototype, "_barElement", 2);
__decorateClass([
  e7(".sub-row")
], HaTopAppBarFixed.prototype, "_subRowElement", 2);
__decorateClass([
  e7(".top-app-bar-fixed-adjust")
], HaTopAppBarFixed.prototype, "_scrollElement", 2);
__decorateClass([
  r9()
], HaTopAppBarFixed.prototype, "_hasSubRow", 2);
__decorateClass([
  n6({ attribute: false })
], HaTopAppBarFixed.prototype, "scrollTarget", 1);

// frontend/src/components/swipe-todo-two-pane-top-app-bar-fixed.ts
var PASSIVE_EVENT_OPTIONS2 = { passive: true };
var HaTwoPaneTopAppBarFixed = class extends HaTopAppBarFixed {
  constructor() {
    super(...arguments);
    this.pane = false;
    this.footer = false;
    this._handlePaneScroll = (ev) => {
      const target = ev.currentTarget;
      target.parentElement?.classList.toggle("scrolled", target.scrollTop > 0);
    };
  }
  _isPaneHeader() {
    return this.pane;
  }
  _renderContent() {
    return b`
      <div
        class=${e8({
      "top-app-bar-fixed-adjust": true,
      "ha-scrollbar": true,
      "top-app-bar-fixed-adjust--pane": this.pane
    })}
      >
        ${this.pane ? b`<div class="pane">
                <div class="shadow-container"></div>
                <div class="ha-scrollbar">
                  <slot name="pane"></slot>
                </div>
                ${this.footer ? b`<div class="footer">
                        <slot name="pane-footer"></slot>
                      </div>` : A}
              </div>` : A}
        <div class="main">
          ${this.pane ? b`<div class="shadow-container"></div>` : A}
          <div class="content">
            <slot></slot>
          </div>
        </div>
      </div>
    `;
  }
  willUpdate(changedProperties) {
    super.willUpdate(changedProperties);
    if (changedProperties.has("pane") && this.hasUpdated) {
      this._unregisterListeners();
    }
  }
  updated(changedProperties) {
    super.updated(changedProperties);
    if (changedProperties.has("pane") && changedProperties.get("pane") !== void 0) {
      this._registerListeners();
      this._syncScrollState();
    }
  }
  _registerListeners() {
    if (this.pane) {
      this._paneElement?.addEventListener(
        "scroll",
        this._handlePaneScroll,
        PASSIVE_EVENT_OPTIONS2
      );
      this._contentElement?.addEventListener(
        "scroll",
        this._handlePaneScroll,
        PASSIVE_EVENT_OPTIONS2
      );
      return;
    }
    super._registerListeners();
  }
  _unregisterListeners() {
    this._paneElement?.removeEventListener("scroll", this._handlePaneScroll);
    this._contentElement?.removeEventListener("scroll", this._handlePaneScroll);
    super._unregisterListeners();
  }
};
HaTwoPaneTopAppBarFixed.styles = [
  haTopAppBarFixedStyles,
  haStyleScrollbar,
  i5`
      .shadow-container {
        position: absolute;
        top: calc(-1 * var(--total-top-app-bar-height));
        width: 100%;
        height: var(--total-top-app-bar-height);
        z-index: 1;
        transition: box-shadow 200ms linear;
      }

      .scrolled .shadow-container {
        box-shadow: var(--ha-box-shadow-m);
      }

      #title {
        border-right: 1px solid rgba(255, 255, 255, 0.12);
        border-inline-end: 1px solid rgba(255, 255, 255, 0.12);
        border-inline-start: initial;
        box-sizing: border-box;
        flex: 0 0 var(--sidepane-width, 250px);
        width: var(--sidepane-width, 250px);
      }

      .top-app-bar-fixed-adjust--pane {
        display: flex;
        overflow: hidden;
      }

      .pane {
        border-right: 1px solid var(--divider-color);
        border-inline-end: 1px solid var(--divider-color);
        border-inline-start: initial;
        box-sizing: border-box;
        display: flex;
        flex: 0 0 var(--sidepane-width, 250px);
        width: var(--sidepane-width, 250px);
        flex-direction: column;
        position: relative;
      }

      .pane .ha-scrollbar {
        flex: 1;
      }

      .pane .footer {
        padding-bottom: 8px;
      }

      .main {
        min-height: 100%;
      }

      .top-app-bar-fixed-adjust--pane .main {
        position: relative;
        flex: 1;
        height: 100%;
        min-width: 0;
      }

      .top-app-bar-fixed-adjust--pane .content {
        height: 100%;
        overflow: auto;
      }
    `
];
__decorateClass([
  n6({ type: Boolean })
], HaTwoPaneTopAppBarFixed.prototype, "pane", 2);
__decorateClass([
  n6({ type: Boolean })
], HaTwoPaneTopAppBarFixed.prototype, "footer", 2);
__decorateClass([
  e7(".content")
], HaTwoPaneTopAppBarFixed.prototype, "_contentElement", 2);
__decorateClass([
  e7(".pane .ha-scrollbar")
], HaTwoPaneTopAppBarFixed.prototype, "_paneElement", 2);
HaTwoPaneTopAppBarFixed = __decorateClass([
  t6("swipe-todo-two-pane-top-app-bar-fixed")
], HaTwoPaneTopAppBarFixed);

// frontend/src/data/config_entries.ts
var deleteConfigEntry = (hass, configEntryId) => hass.callApi("DELETE", `config/config_entries/entry/${configEntryId}`);

// frontend/src/data/entity/entity_registry.ts
init_memoize_one_esm();
init_compute_domain();
init_compare();
var getExtendedEntityRegistryEntry = (callWS, entityId) => callWS({
  type: "config/entity_registry/get",
  entity_id: entityId
});
var entityRegistryByEntityId = memoizeOne(
  (entries) => {
    const entities = {};
    for (const entity of entries) {
      entities[entity.entity_id] = entity;
    }
    return entities;
  }
);
var entityRegistryById = memoizeOne(
  (entries) => {
    const entities = {};
    for (const entity of entries) {
      entities[entity.id] = entity;
    }
    return entities;
  }
);

// frontend/src/common/url/sanitize-http-url.ts
var sanitizeHttpUrl = (url) => {
  if (!url) {
    return void 0;
  }
  try {
    const { protocol } = new URL(url);
    return protocol === "http:" || protocol === "https:" ? url : void 0;
  } catch (_err) {
    return void 0;
  }
};

// frontend/src/data/integration.ts
var sanitizeManifest = (manifest) => manifest ? {
  ...manifest,
  documentation: sanitizeHttpUrl(manifest.documentation),
  issue_tracker: sanitizeHttpUrl(manifest.issue_tracker)
} : manifest;
var fetchIntegrationManifest = (hass, integration) => hass.callWS({ type: "manifest/get", integration }).then(sanitizeManifest);

// frontend/src/panels/todo/ha-panel-todo.ts
init_todo();

// src/shims/show-dialog-config-flow.ts
var showConfigFlowDialog = (_element, dialogParams) => {
  const domain = dialogParams.startFlowHandler;
  navigate(
    domain ? `/config/integrations/dashboard/add?domain=${encodeURIComponent(domain)}` : "/config/integrations/dashboard/add"
  );
};

// frontend/src/panels/todo/ha-panel-todo.ts
init_show_dialog_box();

// src/shims/show-ha-voice-command-dialog.ts
var showVoiceCommandDialog = () => {
  mainWindow.dispatchEvent(
    new CustomEvent("hass-quick-bar-trigger", {
      detail: new KeyboardEvent("keydown", { key: "a" })
    })
  );
};

// frontend/src/panels/todo/ha-panel-todo.ts
init_show_dialog_todo_item_editor();
var PanelTodo = class extends i7 {
  constructor() {
    super(...arguments);
    this.narrow = false;
    this.mobile = false;
    this._openAddItemFromUrl = false;
    this._showPaneController = new h6(this, {
      callback: (entries) => entries[0]?.contentRect.width > 750
    });
    this._conversation = memoizeOne(
      (_components) => isComponentLoaded(this.hass.config, "conversation")
    );
    this._setIsMobile = (ev) => {
      this.mobile = ev.matches;
    };
    this._cardConfig = memoizeOne(
      (entityId) => ({
        type: "custom:swipe-todo-card",
        entity: entityId,
        swipe_actions: true
      })
    );
  }
  connectedCallback() {
    super.connectedCallback();
    this._mql = window.matchMedia(
      "(max-width: 450px), all and (max-height: 500px)"
    );
    this._mql.addEventListener("change", this._setIsMobile);
    this.mobile = this._mql.matches;
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this._mql?.removeEventListener("change", this._setIsMobile);
    this._mql = void 0;
  }
  willUpdate(changedProperties) {
    super.willUpdate(changedProperties);
    if (!this.hasUpdated) {
      this.hass.loadFragmentTranslation("lovelace");
      const params = decodeTodoQueryParams(extractSearchParamsObject());
      this._openAddItemFromUrl = params.add_item ?? false;
      if (params.entity_id) {
        this._entityId = params.entity_id;
      } else {
        if (this._entityId && !(this._entityId in this.hass.states)) {
          this._entityId = void 0;
        }
        if (!this._entityId) {
          this._entityId = getTodoLists(
            this.hass.states,
            this.hass.entities,
            this.hass.formatEntityName,
            this.hass.locale.language,
            false
          )[0]?.entity_id;
        }
      }
    }
    if (changedProperties.has("_entityId") || !this.hasUpdated) {
      this._setupTodoElement();
    }
    if (!this._openAddItemFromUrl || !this._entityId) {
      return;
    }
    this._openAddItemFromUrl = false;
    navigate(
      constructUrlCurrentPath(
        createTodoQueryString({ entity_id: this._entityId })
      ),
      { replace: true }
    );
    if (supportsFeature(
      this.hass.states[this._entityId],
      1 /* CREATE_TODO_ITEM */
    )) {
      this._addItem();
    }
  }
  _setupTodoElement() {
    if (!this._entityId) {
      navigate(constructUrlCurrentPath(""), { replace: true });
      return;
    }
    navigate(
      constructUrlCurrentPath(
        createTodoQueryString({ entity_id: this._entityId })
      ),
      { replace: true }
    );
  }
  render() {
    const entityRegistryEntry = this._entityId ? this.hass.entities[this._entityId] : void 0;
    const entityState = this._entityId ? this.hass.states[this._entityId] : void 0;
    const showPane = this._showPaneController.value ?? !this.narrow;
    const todoLists = getTodoLists(
      this.hass.states,
      this.hass.entities,
      this.hass.formatEntityName,
      this.hass.locale.language,
      false
    );
    const listItems = todoLists.map(
      (list) => b`<ha-dropdown-item
          @click=${this._setEntityId}
          value=${list.entity_id}
          .selected=${list.entity_id === this._entityId}
        >
          <ha-state-icon .stateObj=${list} slot="icon"></ha-state-icon
          >${list.name}
        </ha-dropdown-item> `
    );
    return b`
      <swipe-todo-two-pane-top-app-bar-fixed
        .pane=${showPane}
        footer
        .narrow=${this.narrow}
      >
        <div slot="title">
          ${!showPane ? b`<ha-dropdown class="lists">
                  <ha-button slot="trigger">
                    <div>
                      ${this._entityId ? entityState ? this.hass.formatEntityName(entityState) : this._entityId : A}
                    </div>
                    <ha-svg-icon
                      slot="end"
                      .path=${mdiChevronDown}
                    ></ha-svg-icon>
                  </ha-button>
                  ${listItems}
                  ${this.hass.user?.is_admin ? b`<wa-divider></wa-divider>
                          <ha-dropdown-item @click=${this._addList}>
                            <ha-svg-icon
                              .path=${mdiPlus}
                              slot="icon"
                            ></ha-svg-icon>
                            ${this.hass.localize("ui.panel.todo.create_list")}
                          </ha-dropdown-item>` : A}
                </ha-dropdown>` : this.hass.localize("panel.todo")}
        </div>
        <ha-list-base
          slot="pane"
          aria-label=${this.hass.localize("panel.todo")}
        >
          ${todoLists.map(
      (list) => b`
              <ha-list-item-button
                .entityId=${list.entity_id}
                class=${list.entity_id === this._entityId ? "selected" : ""}
                aria-current=${list.entity_id === this._entityId ? "true" : "false"}
                @click=${this._setEntityIdFromRow}
              >
                <ha-state-icon slot="start" .stateObj=${list}></ha-state-icon>
                <span slot="headline">${list.name}</span>
              </ha-list-item-button>
            `
    )}
        </ha-list-base>
        ${showPane && this.hass.user?.is_admin ? b`<ha-button
                slot="pane-footer"
                appearance="filled"
                @click=${this._addList}
              >
                <ha-svg-icon slot="start" .path=${mdiPlus}></ha-svg-icon>
                ${this.hass.localize("ui.panel.todo.create_list")}
              </ha-button>` : A}
        <ha-dropdown
          slot="actionItems"
          @wa-select=${this._handleDropdownSelect}
        >
          <ha-icon-button
            slot="trigger"
            .label=${""}
            .path=${mdiDotsVertical}
          ></ha-icon-button>
          ${this._conversation(this.hass.config.components) ? b`<ha-dropdown-item
                  value="info"
                  .disabled=${!this._entityId}
                >
                  <ha-svg-icon .path=${mdiInformationOutline} slot="icon">
                  </ha-svg-icon>
                  ${this.hass.localize("ui.panel.todo.information")}
                </ha-dropdown-item>` : A}
          <wa-divider></wa-divider>
          <ha-dropdown-item value="assist">
            <ha-svg-icon .path=${mdiCommentProcessingOutline} slot="icon">
            </ha-svg-icon>
            ${this.hass.localize("ui.panel.todo.assist")}
          </ha-dropdown-item>
          ${entityRegistryEntry?.platform === "local_todo" ? b` <wa-divider></wa-divider>
                  <ha-dropdown-item
                    value="delete"
                    variant="danger"
                    .disabled=${!this._entityId}
                  >
                    <ha-svg-icon .path=${mdiDelete} slot="icon" class="warning">
                    </ha-svg-icon>
                    ${this.hass.localize("ui.panel.todo.delete_list")}
                  </ha-dropdown-item>` : A}
        </ha-dropdown>
        <div id="columns">
          <div class="column">
            ${this._entityId ? b`
                    <hui-card
                      .hass=${this.hass}
                      .config=${this._cardConfig(this._entityId)}
                    ></hui-card>
                  ` : A}
          </div>
        </div>
        ${entityState && supportsFeature(entityState, 1 /* CREATE_TODO_ITEM */) ? b`<ha-button class="fab" size="l" @click=${this._addItem}>
                <ha-svg-icon slot="start" .path=${mdiPlus}></ha-svg-icon>
                ${this.hass.localize("ui.panel.todo.add_item")}
              </ha-button>` : A}
      </swipe-todo-two-pane-top-app-bar-fixed>
    `;
  }
  async _addList() {
    showConfigFlowDialog(this, {
      startFlowHandler: "local_todo",
      manifest: await fetchIntegrationManifest(this.hass, "local_todo")
    });
  }
  _showMoreInfoDialog() {
    if (!this._entityId) {
      return;
    }
    fireEvent(this, "hass-more-info", { entityId: this._entityId });
  }
  async _deleteList() {
    if (!this._entityId) {
      return;
    }
    const entityRegistryEntry = await getExtendedEntityRegistryEntry(
      this.hass.callWS,
      this._entityId
    );
    if (entityRegistryEntry.platform !== "local_todo") {
      return;
    }
    const entryId = entityRegistryEntry.config_entry_id;
    if (!entryId) {
      return;
    }
    const confirmed = await showConfirmationDialog(this, {
      title: this.hass.localize("ui.panel.todo.delete_confirm_title", {
        name: this._entityId in this.hass.states ? this.hass.formatEntityName(this.hass.states[this._entityId]) : this._entityId
      }),
      text: this.hass.localize("ui.panel.todo.delete_confirm_text"),
      confirmText: this.hass.localize("ui.common.delete"),
      dismissText: this.hass.localize("ui.common.cancel"),
      destructive: true
    });
    if (!confirmed) {
      return;
    }
    const result = await deleteConfigEntry(this.hass, entryId);
    this._entityId = getTodoLists(
      this.hass.states,
      this.hass.entities,
      this.hass.formatEntityName,
      this.hass.locale.language,
      false
    )[0]?.entity_id;
    if (result.require_restart) {
      showAlertDialog(this, {
        text: this.hass.localize("ui.panel.todo.restart_confirm")
      });
    }
  }
  _showVoiceCommandDialog() {
    showVoiceCommandDialog(this, this.hass, { pipeline_id: "last_used" });
  }
  _addItem() {
    showTodoItemEditDialog(this, { entity: this._entityId });
  }
  _handleDropdownSelect(ev) {
    const action = ev.detail?.item?.value;
    if (!action) {
      return;
    }
    switch (action) {
      case "info":
        this._showMoreInfoDialog();
        break;
      case "assist":
        this._showVoiceCommandDialog();
        break;
      case "delete":
        this._deleteList();
        break;
    }
  }
  _setEntityId(ev) {
    const item = ev.currentTarget;
    this._entityId = item.value;
  }
  _setEntityIdFromRow(ev) {
    this._entityId = ev.currentTarget.entityId;
  }
  static get styles() {
    return [
      haStyle,
      i5`
        :host {
          display: block;
        }
        #columns {
          display: flex;
          flex-direction: row;
          justify-content: center;
          margin: 8px;
          padding-bottom: 70px;
        }
        .column {
          flex: 1 0 0;
          max-width: 500px;
          min-width: 0;
        }
        ha-dropdown {
          display: inline-block;
          max-width: 100%;
        }
        ha-dropdown ha-button {
          --ha-font-size-m: var(--ha-font-size-l);
        }
        ha-dropdown ha-button div {
          text-overflow: ellipsis;
          width: 100%;
          overflow: hidden;
          white-space: nowrap;
          display: block;
        }
        .fab {
          position: fixed;
          right: calc(16px + var(--safe-area-inset-right, 0px));
          bottom: calc(16px + var(--safe-area-inset-bottom, 0px));
          inset-inline-end: calc(16px + var(--safe-area-inset-right, 0px));
          inset-inline-start: initial;
          --ha-button-box-shadow: var(--ha-box-shadow-l);
        }

        ha-button[slot="pane-footer"] {
          display: block;
          width: fit-content;
          margin: var(--ha-space-2) auto var(--ha-space-2);
        }

        ha-dropdown.lists ha-dropdown-item {
          max-width: 80vw;
        }

        ha-list-item-button.selected {
          --icon-primary-color: var(--primary-color);
        }
        ha-list-item-button.selected::part(base) {
          background-color: var(--ha-color-fill-primary-quiet-resting);
        }
        ha-list-item-button.selected::part(headline) {
          color: var(--primary-color);
        }
      `
    ];
  }
};
__decorateClass([
  n6({ attribute: false })
], PanelTodo.prototype, "hass", 2);
__decorateClass([
  n6({ type: Boolean, reflect: true })
], PanelTodo.prototype, "narrow", 2);
__decorateClass([
  n6({ type: Boolean, reflect: true })
], PanelTodo.prototype, "mobile", 2);
__decorateClass([
  r9(),
  storage({
    key: "selectedTodoEntity",
    state: true
  })
], PanelTodo.prototype, "_entityId", 2);
PanelTodo = __decorateClass([
  t6("swipe-todo-panel-base")
], PanelTodo);

// src/swipe-todo-card.ts
var CARD_TAG = "swipe-todo-card";
var EDITOR_TAG = "swipe-todo-card-editor";
var DEFAULTS = {
  swipe_actions: true
};
var PANEL_TAG = "swipe-todo-panel";
var PATCH_STRINGS = {
  "ui.panel.lovelace.cards.todo-list.swipe_complete": {
    en: "Complete",
    de: "Erledigt"
  },
  "ui.panel.lovelace.cards.todo-list.swipe_reactivate": {
    en: "Reactivate",
    de: "Wieder aktiv"
  },
  "ui.panel.lovelace.cards.todo-list.delete_duplicates": {
    en: "Delete duplicate items",
    de: "Doppelte Eintr\xE4ge l\xF6schen"
  },
  "ui.panel.lovelace.cards.todo-list.action_error": {
    en: "Unable to update the to-do list",
    de: "Die To-do-Liste konnte nicht aktualisiert werden"
  },
  "ui.panel.lovelace.cards.todo-list.delete_duplicates_confirm_title": {
    en: "Delete duplicate items?",
    de: "Doppelte Eintr\xE4ge l\xF6schen?"
  },
  "ui.panel.lovelace.cards.todo-list.delete_duplicates_confirm_text": {
    en: ({ number }) => `${number} duplicate ${number === 1 ? "item" : "items"} will be permanently deleted from the to-do list. Active items are kept.`,
    de: ({ number }) => `${number} ${number === 1 ? "doppelter Eintrag wird" : "doppelte Eintr\xE4ge werden"} endg\xFCltig aus der To-do-Liste gel\xF6scht. Aktive Eintr\xE4ge bleiben erhalten.`
  },
  "ui.panel.lovelace.editor.card.todo-list.swipe_actions": {
    en: "Swipe actions",
    de: "Wischaktionen"
  },
  "ui.panel.lovelace.editor.card.todo-list.swipe_actions_helper": {
    en: "Swipe to complete, reactivate, or delete items. Also adds duplicate deletion to the menu. In manually ordered lists, hold an active item for a second to drag it; completed items move to the top of the completed items and reactivated items to the bottom of the active items.",
    de: "Wische, um Eintr\xE4ge zu erledigen, zu reaktivieren oder zu l\xF6schen. F\xFCgt auch das L\xF6schen doppelter Eintr\xE4ge zum Men\xFC hinzu. Bei manueller Sortierung: Halte einen aktiven Eintrag eine Sekunde gedr\xFCckt, um ihn zu ziehen. Erledigte Eintr\xE4ge wandern an den Anfang der erledigten, reaktivierte an das Ende der aktiven Eintr\xE4ge."
  }
};
var WITH_FALLBACKS = Symbol("swipe-todo-fallbacks");
var withFallbacks = (localize, language) => {
  const lang = language?.split("-")[0] ?? "en";
  return ((key, ...args) => {
    const translated = localize(key, ...args);
    if (translated) return translated;
    const fallback = PATCH_STRINGS[key]?.[lang] ?? PATCH_STRINGS[key]?.en;
    if (typeof fallback === "function") return fallback(args[0] ?? {});
    return fallback ?? "";
  });
};
var withPatchStrings = (target) => target[WITH_FALLBACKS] ? target : {
  ...target,
  localize: withFallbacks(target.localize, target.language),
  [WITH_FALLBACKS]: true
};
var SwipeTodoCard = class extends HuiTodoListCard {
  // The interaction bundle is on by default here, opt-in in the built-in card.
  setConfig(config) {
    super.setConfig({ ...DEFAULTS, ...config });
  }
  willUpdate(changedProps) {
    super.willUpdate(changedProps);
    if (changedProps.has("_i18n") && this._i18n)
      this._i18n = withPatchStrings(this._i18n);
  }
  static getStubConfig(hass, entities, entitiesFallback) {
    return {
      ...HuiTodoListCard.getStubConfig(hass, entities, entitiesFallback),
      type: `custom:${CARD_TAG}`
    };
  }
  // The patched editor; Home Assistant's own one is loaded first because it
  // brings the form components both of them render with
  static async getConfigElement() {
    await builtInTodoCardReady;
    const builtIn = customElements.get("hui-todo-list-card");
    await builtIn.getConfigElement();
    return document.createElement(EDITOR_TAG);
  }
};
var SwipeTodoCardEditor = class extends HuiTodoListEditor {
  setConfig(config) {
    super.setConfig({ ...DEFAULTS, ...config });
  }
  willUpdate(changedProps) {
    if (changedProps.has("hass") && this.hass)
      this.hass = withPatchStrings(this.hass);
    super.willUpdate(changedProps);
  }
};
var PanelBase = customElements.get(`${PANEL_TAG}-base`);
var SwipeTodoPanel = class extends PanelBase {
  constructor() {
    super(...arguments);
    this._fragmentRequested = false;
  }
  willUpdate(changedProps) {
    super.willUpdate?.(changedProps);
    if (!this._fragmentRequested && this.hass) {
      this._fragmentRequested = true;
      this.hass.loadFragmentTranslation("todo");
    }
  }
};
if (!customElements.get(CARD_TAG)) {
  customElements.define("swipe-todo-card", SwipeTodoCard);
  customElements.define("swipe-todo-card-editor", SwipeTodoCardEditor);
  customElements.define("swipe-todo-panel", SwipeTodoPanel);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: CARD_TAG,
    name: "Swipe To-do List Card",
    description: "The Home Assistant to-do list card with swipe actions and hold-to-reorder."
  });
  console.info(
    `%c SWIPE-TODO-CARD %c v${"2.0.5"} `,
    "color: white; background: #03a9f4; font-weight: bold",
    "color: #03a9f4; background: white; font-weight: bold"
  );
}
