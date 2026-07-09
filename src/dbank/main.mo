import Debug "mo:base/Debug";
import Time "mo:base/Time";
import Float "mo:base/Float";

actor DBank {
  stable var currentValue : Float = 100;
  stable var startTime : Int = Time.now();
  let id = 234892340928340928349;

  public func topUp(amount : Float) {
    currentValue += amount;
    Debug.print(debug_show(currentValue));
  };

  public func withdrawal(amount : Float) {
    let tempValue = currentValue - amount;

    if (tempValue >= 0) {
      currentValue -= amount;
      Debug.print(debug_show(currentValue));
    } else {
      Debug.print("Amount too large, currentValue less than zero.");
    };
  };

  public query func checkBalance() : async Float {
    return currentValue;
  };

  public func compound() {
  let currentTime = Time.now();
  let timeElapsedNS = currentTime - startTime;
  let timeElapsed = Float.fromInt(timeElapsedNS) / 1_000_000_000;
  let timeElapsedDays = timeElapsed / (24.0 * 60.0 * 60.0);
  currentValue := currentValue * Float.pow(1.01, timeElapsedDays);
  startTime := currentTime;
};
}