import Options from "./Options";

function Questions({ questions, index, dispatch, answer }) {
  return (
    <div>
      <h4>{questions[index].question}</h4>
      <Options
        answer={answer}
        question={questions[index]}
        index={index}
        dispatch={dispatch}
      />
    </div>
  );
}

export default Questions;
