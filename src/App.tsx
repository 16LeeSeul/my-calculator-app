import {useState} from 'react';
import Decimal from 'decimal.js';

// state가 객체인 경우, 타입을 인터페이스로 정의 (코드 가독성, 유지보수성 높아짐)
interface CalculatorState{
  currentNumber: string;    // 현재 입력 중인 숫자
  previousNumber: string;   // 이전에 입력한 숫자
  operation: string | null; // 연산 기호 또는 null
  isNewNumber: boolean;     // 새로운 숫자 입력 여부
}

export default function App() {
  const [state, setState] = useState<CalculatorState>({   
      /* CalculatorState 인터페이스를 useState 훅을 제네릭 타입으로 지정
         상태 객체는 CalculatorState 구조를 따라야 하므로 잘못된 타입의 값이 속성에 할당되는 오류 방지  */
    currentNumber: '0',  // 현재 계산기 화면에 표시되는 숫자
    previousNumber: '',  // 연산 기호 버튼을 클릭하기 전 입력한 숫자 저장
    operation: null,     // 클릭한 연산 기호 저장
    isNewNumber: true,   // 새로운 숫자를 새로 입력할지 여부를 나타내는 플래그 
                         // (true : 새로운 숫자로 대체, false : 기존 숫자 뒤에 이어붙임)
  });

  // 숫자 버튼 클릭 처리 함수
  const handleNumberClick = (
    event: React.MouseEvent<HTMLInputElement, MouseEvent>
  ) => {
    const value = event.currentTarget.value;  // 클릭한 버튼의 숫자
    if (state.isNewNumber){  // 처음 입력하는 상황인지(true), 이미 이전에 숫자를 입력한 상태인지(false) 판단
      setState({
        ...state,
        currentNumber: value,  // 현재숫자(currentNumber)를 새로 입력한 값(value)로 교체
        isNewNumber: false,    // 숫자를 입력한 상태로 바꿈(isNewNumber)
      });
    } else {
      setState({
        ...state,
        currentNumber: state.currentNumber + value, 
            // 기존숫자(currentNumber)에 새로 입력한 숫자(value)를 이어 붙임
      });
    }
    console.log(event.currentTarget.value);
  };

  // 연산 기호 버튼 클릭 처리 함수
  const handleOperatorClick = (
    event: React.MouseEvent<HTMLInputElement, MouseEvent>
  ) => {

    if (state.currentNumber === '0') return ; // 숫자를 입력하지 않고 연산 입력하면 바로 리턴
    // 현재 클릭한 연상 기호 가져오기
    const operator = event.currentTarget.value;
    // 현재 출력칸에 표시된 숫자를 숫자형으로 변환
    const current = parseFloat(state.currentNumber || '0');
    // 이전 숫자와 연산 기호가 모두 있는 경우 (연속 연산)
    if (state.previousNumber !== '' && state.operation) {
      const prev = parseFloat(state.previousNumber);
      let result  = 0;

      // 연산 기호에 따라 연산 수행
      switch (state.operation) {
        case '+':
          result = new Decimal(prev).plus(current).toNumber();
          break;
        case '-':
          result = new Decimal(prev).minus(current).toNumber();
          break;
        case '*':
          result = new Decimal(prev).times(current).toNumber();
          break;
        case '/' :
          result = new Decimal(prev).dividedBy(current).toNumber();
          break;
      }
      if (operator === '=') {   // = 버튼 클릭 시 연산 종료
        setState({
          currentNumber: result.toString(),
          previousNumber: '',
          operation: null,
          isNewNumber: true,
        });
      } else {                  // 다른 연산 기호 버튼 클릭 시 연산 유지
        setState({
          currentNumber: result.toString(),
          previousNumber: result.toString(),
          operation: operator,
          isNewNumber: true,
        });
      }
    } else if (state.currentNumber !== '' && operator === '=') {
        // 숫자 한번 입력 + 등호 버튼 >> 다음 입력을 새 숫자로 간주
        setState({
          ...state,
          isNewNumber: true,
        });
    } else {                    // 첫 번재 숫자 입력 후 연산 기호 버튼 클릭 시 
        setState({
          currentNumber: current.toString(),
          previousNumber: current.toString(),
          operation: operator,
          isNewNumber: true,
        });
      }
    console.log(event.currentTarget.value);
  };

  // C 버튼 클릭 처리 함수 : 모든 상태 초기화
  const handleClear = () => {
    setState({
      currentNumber: '0',
      previousNumber: '',
      operation: null,
      isNewNumber: true,
    })
    console.log('clear');
  };

  // 소수점 버튼 클릭 처리 함수 : 현재 숫자에 소수점이 없을 경우에만 추가
  const handleDot = () => {
    if (!state.currentNumber.includes('.')){
      setState({
        ...state,
        currentNumber: state.currentNumber + '.',
        isNewNumber: false,
      });
    }
    console.log('dot');
  };

  return (
    <>
        <article className="calculator">
        <form name="forms">
        <input type='text' name='output' value={state.currentNumber} readOnly />
        <input type="button" className="clear" value="C" onClick={handleClear} />
        <input type="button" className="operator" value="/" 
               onClick = {handleOperatorClick} />
        <input type="button" value="1" onClick={handleNumberClick} />
        <input type="button" value="2" onClick={handleNumberClick} />
        <input type="button" value="3" onClick={handleNumberClick} />
        <input type="button" className="operator" value="*" 
               onClick = {handleOperatorClick} />
        <input type="button" value="4" onClick={handleNumberClick} />
        <input type="button" value="5" onClick={handleNumberClick} />
        <input type="button" value="6" onClick={handleNumberClick} />
        <input type="button" className="operator" value="+" 
               onClick = {handleOperatorClick} />
        <input type="button" value="7" onClick={handleNumberClick} />
        <input type="button" value="8" onClick={handleNumberClick} />
        <input type="button" value="9" onClick={handleNumberClick} />
        <input type="button" className="operator" value="-" 
               onClick = {handleOperatorClick} />
        <input type="button" className="dot" value="." onClick={handleDot} />
        <input type="button" value="0" onClick={handleNumberClick} />
        <input type="button" className="operator result" value="=" 
               onClick={handleOperatorClick} />
      </form>
    </article>

    </>
  );
}