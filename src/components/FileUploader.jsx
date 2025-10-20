import React, { useState } from "react";
import Preview from "./Preview";

const FileUploader = () => {
  const [filesList, setFilesList] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [fileNamesSet, setFileNamesSet] = useState(new Set());

  const handleChange = (files) => {
    const filesToBeAdded = [...Object.values(files)]?.filter((file) => {
      if (fileNamesSet.has(file?.name)) {
        return false;
      } else {
        setFileNamesSet((prevSetValue) => {
          prevSetValue.add(file?.name);
          return prevSetValue;
        });
        return true;
      }
    });

    setFilesList((prevFilesList) => {
      return [...prevFilesList, ...filesToBeAdded];
    });
  };

  const handleAllUploadDelete = () => {
    setFilesList([]);
    setFileNamesSet(new Set());
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files;
    handleChange(droppedFile);
  };

  return (
    <div className="file-uploader">
      <div>
        {/* Drag and drop zone */}
        <div
          onDragEnter={handleDragEnter}
          onDragOver={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`dropzone ${isDragging ? "dragging" : ""}`}
        >
          <p>Drag And Drop files here</p>
          <input
            type="file"
            multiple
            className="hidden-input"
            id="file-input"
            onChange={(e) => handleChange(e.target.files)}
          />
          <label className="browse-btn" htmlFor="file-input">
            Browse Files
          </label>
        </div>
      </div>
      <div>
        {filesList?.length === 0 ? (
          <p>Upload files here</p>
        ) : (
          <button onClick={() => handleAllUploadDelete()}>
            Delete all uploads
          </button>
        )}
      </div>
      {/* Preview zone */}
      <div className="preview-container">
        {filesList?.map((file, index) => {
          return (
            <Preview
              key={index}
              index={index}
              fileDetail={file}
              setFilesList={setFilesList}
              setFileNamesSet={setFileNamesSet}
            />
          );
        })}
      </div>
    </div>
  );
};

export default FileUploader;
