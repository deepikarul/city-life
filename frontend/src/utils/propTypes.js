import PropTypes from "prop-types";

/** Shapes shared by several components. */

export const userShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
});

export const eventShape = PropTypes.shape({
  _id: PropTypes.string.isRequired,
  event_name: PropTypes.string.isRequired,
  theme: PropTypes.string.isRequired,
  start_date: PropTypes.string.isRequired,
  end_date: PropTypes.string.isRequired,
  start_time: PropTypes.string.isRequired,
  end_time: PropTypes.string.isRequired,
  saved: PropTypes.bool.isRequired,
  mine: PropTypes.bool.isRequired,
});

export const filtersShape = PropTypes.shape({
  before: PropTypes.string.isRequired,
  after: PropTypes.string.isRequired,
  themes: PropTypes.arrayOf(PropTypes.string).isRequired,
});
