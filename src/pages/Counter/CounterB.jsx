import React from "react";
import PropTypes from "prop-types";
import styles from "./Counter.module.scss";

function CounterB({ value, onIncrease }) {
  console.log("CounterB render");

  return (
    <div className="mb-4 rounded-lg border p-4 shadow">
      <h2 className={styles.title}>Count B is {value}</h2>
      <button
        className="mt-2 rounded bg-indigo-600 px-4 py-2 text-white"
        onClick={onIncrease}
      >
        Increase Count B
      </button>
    </div>
  );
}

CounterB.propTypes = {
  value: PropTypes.number.isRequired,
  onIncrease: PropTypes.func.isRequired,
};

export default React.memo(CounterB);
