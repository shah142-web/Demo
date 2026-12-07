
import React, { useState } from "react";
import {
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const days = ["SU", "M", "T", "W", "TH", "F", "S"];

  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [hour, setHour] = useState(11);
  const [minute, setMinute] = useState(30);
  const [period, setPeriod] = useState("AM");

  const hours = Array.from({ length: 12 }, (_, i) => i + 1);
  const minutes = Array.from({ length: 60 }, (_, i) => i);
  const itemHeight = 48;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>

        {/* Time Heading */}
        <View style={{ paddingHorizontal: 13, marginTop: 30 }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>
            What time would you like to meditate?
          </Text>
        </View>

        {/* Description */}
        <View style={{ paddingHorizontal: 14, marginTop: 8 }}>
          <Text style={{ color: "gray", fontSize: 12 }}>
            Any time you would choose, but we recommend first thing in the morning.
          </Text>
        </View>

        {/* Time Picker Box */}
        <View
          style={{
            flexDirection: "row",
            backgroundColor: "#F1F1F8",
            borderRadius: 20,
            paddingHorizontal: 20,
            alignItems: "center",
            justifyContent: "center",
            width: 330,
            height: 180,
            alignSelf: "center",
            marginTop: 25,
          }}
        >

          {/* Hours */}
          <View style={{ height: 160, width: 70, overflow: "hidden" }}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              snapToInterval={itemHeight}
              decelerationRate="fast"
              bounces={false}
              contentOffset={{ x: 0, y: (hour - 1) * itemHeight }}
              getItemLayout={(_, index) => ({
                length: itemHeight,
                offset: itemHeight * index,
                index,
              })}
              onMomentumScrollEnd={(event) => {
                const index = Math.round(
                  event.nativeEvent.contentOffset.y / itemHeight
                );
                setHour(hours[Math.max(0, Math.min(index, 11))]);
              }}
            >
              {hours.map((h) => (
                <TouchableOpacity
                  key={h}
                  onPress={() => setHour(h)}
                  style={{
                    height: itemHeight,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      color: hour === h ? "#1A1A2E" : "#A8A8B8",
                      fontSize: hour === h ? 26 : 24,
                      fontWeight: hour === h ? "bold" : "normal",
                    }}
                  >
                    {h}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Minutes */}
          <View style={{ height: 160, width: 70, overflow: "hidden", marginLeft: 10 }}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              snapToInterval={itemHeight}
              decelerationRate="fast"
              bounces={false}
              contentOffset={{ x: 0, y: minute * itemHeight }}
              getItemLayout={(_, index) => ({
                length: itemHeight,
                offset: itemHeight * index,
                index,
              })}
              onMomentumScrollEnd={(event) => {
                const index = Math.round(
                  event.nativeEvent.contentOffset.y / itemHeight
                );
                setMinute(minutes[Math.max(0, Math.min(index, 59))]);
              }}
            >
              {minutes.map((m) => (
                <TouchableOpacity
                  key={m}
                  onPress={() => setMinute(m)}
                  style={{
                    height: itemHeight,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      color: minute === m ? "#1A1A2E" : "#A8A8B8",
                      fontSize: minute === m ? 26 : 24,
                      fontWeight: minute === m ? "bold" : "normal",
                    }}
                  >
                    {String(m).padStart(2, "0")}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* AM / PM */}
          <View style={{ height: 160, width: 70, overflow: "hidden", marginLeft: 10 }}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              snapToInterval={itemHeight}
              decelerationRate="fast"
              bounces={false}
              contentOffset={{ x: 0, y: (period === "AM" ? 0 : 1) * itemHeight }}
              getItemLayout={(index) => ({
                length: itemHeight,
                offset: itemHeight * index,
                index,
              })}
              onMomentumScrollEnd={(event) => {
                const index = Math.round(
                  event.nativeEvent.contentOffset.y / itemHeight
                );
                setPeriod(index === 0 ? "AM" : "PM");
              }}
            >
              {["AM", "PM"].map((p) => (
                <TouchableOpacity
                  key={p}
                  onPress={() => setPeriod(p)}
                  style={{
                    height: itemHeight,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      color: period === p ? "#1A1A2E" : "#A8A8B8",
                      fontSize: period === p ? 26 : 24,
                      fontWeight: period === p ? "bold" : "normal",
                    }}
                  >
                    {p}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

        </View>

        {/* Days Heading */}
        <View style={{ paddingHorizontal: 14, marginTop: 35 }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>
            Which day would you like to meditate?
          </Text>
        </View>

        {/* Days Description */}
        <View style={{ paddingHorizontal: 14, marginTop: 8 }}>
          <Text style={{ color: "gray", fontSize: 13 }}>
            Everyday is best. But we recommend picking at least five.
          </Text>
        </View>

        {/* Days Selection */}
        <View
          style={{
            flexDirection: "row",
            gap: 8,
            marginHorizontal: 12,
            marginTop: 18,
            marginBottom: 8,
          }}
        >
          {days.map((day) => {
            const isSelected = selectedDays.includes(day);

            return (
              <TouchableOpacity
                key={day}
                onPress={() => {
                  setSelectedDays((prev) =>
                    prev.includes(day)
                      ? prev.filter((item) => item !== day)
                      : [...prev, day]
                  );
                }}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 22.5,
                  backgroundColor: isSelected ? "black" : "white",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text style={{ color: isSelected ? "white" : "black" }}>
                  {day}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Save Button */}
        <TouchableOpacity
          onPress={() => {
            console.log("Selected Time:", `${hour}:${String(minute).padStart(2, "0")} ${period}`);
            console.log("Selected Days:", selectedDays);
            alert ("your Time Has Selected")
          }}
          style={{
            backgroundColor: "rgba(34, 101, 226, 0.65)",
            width: 300,
            height: 40,
            marginTop: 25,
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 20,
            alignSelf: "center",
          }}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>Save</Text>
        </TouchableOpacity>

        {/* No Thanks */}
        <TouchableOpacity
          onPress={() => {
            setSelectedDays([]);
            setHour(11);
            setMinute(30);
            setPeriod("AM");
          }}
          style={{
            marginTop: 12,
            justifyContent: "center",
            alignSelf: "center",
          }}
        >
          <Text>No THANKS</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}
