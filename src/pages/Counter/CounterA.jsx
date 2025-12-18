import React from "react";
import PropTypes from "prop-types";
import styles from "./Counter.module.scss";

function CounterA({ value, onIncrease }) {
  console.log("CounterA render");
  return (
    <div className="mb-4 rounded-lg border p-4 shadow">
      <h2 className={styles.title}>Counter A is {value}</h2>
      <button
        className="mt-2 rounded bg-blue-500 px-4 py-2 text-white"
        onClick={onIncrease}
      >
        Increase Count A
      </button>
    </div>
  );
}

CounterA.propTypes = {
  value: PropTypes.number.isRequired,
  onIncrease: PropTypes.func.isRequired,
};

export default React.memo(CounterA);
