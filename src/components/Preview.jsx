import React from "react";

const Preview = ({
  index = 0,
  fileDetail = [],
  setFilesList = () => {},
  setFileNamesSet = () => {},
}) => {
  const handleRemoveFile = (index, fileName) => {
    setFileNamesSet((prevSetValue) => {
      prevSetValue.delete(fileName);
      return prevSetValue;
    });
    setFilesList((prevFilesData) => {
      return [
        ...prevFilesData.slice(0, index),
        ...prevFilesData.slice(index + 1),
      ];
    });
  };

  return (
    <div className="file-preview">
      <img
        className="thumbnail"
        src={URL.createObjectURL(fileDetail)}
        alt={fileDetail?.name}
      />
      <div className="file-info">
        <span className="file-name">{fileDetail?.name}</span>
        <span className="file-size">
          {(fileDetail?.size / 1024).toFixed(2)} KB
        </span>
      </div>
      <button
        className="remove-btn"
        onClick={() => handleRemoveFile(index, fileDetail?.name)}
      >
        X
      </button>
    </div>
  );
};

export default Preview;
